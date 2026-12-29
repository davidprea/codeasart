// The graph is 1200 x 700 when there is room for it, and smaller on small screens.
let h = 700;
let w = 1200;

// Phones and tablets have no hover, so there one tap shows the tooltip and the cards together.
const touch = window.matchMedia("(hover: none)").matches;

function setSize() {
	w = Math.min(1200, document.body.clientWidth);
	h = w == 1200 ? 700 : Math.max(320, Math.min(700, window.innerHeight - 16));
}

function loaded() {
	d3.select("#close_cards")
		.on("click",hideCards)

	
	d3.queue()
//		.defer(d3.json, 'data/categories.json' )
		.defer(d3.json, 'data/war.json')
			.await( dataLoaded )
}

function dataLoaded( error, data ) {
	console.log("Data Loaded");
	//console.log(error);
	console.log(data);
	
	draw(data);
	
	// Draw it again when the width changes, such as when a phone is turned sideways.
	window.addEventListener("resize", function() {
		if (Math.min(1200, document.body.clientWidth) != w) {
			hideTooltip();
			hideCards();
			draw(data);
		}
	})
}

function draw( data ) {
	setSize();
	
	d3.select("#svg")
		.attr("width", w)
		.attr("height", h)
		.selectAll("circle").remove();
	
	let margins = {"x":20, "y":20};
	
	// y-axis: initial state
	let minA = d3.min( data, function(d){return d.initial_state[0]});
	let maxA = d3.max( data, function(d){return d.initial_state[0]});
	let minB = d3.min( data, function(d){return d.initial_state[1]});
	let maxB = d3.max( data, function(d){return d.initial_state[1]});
	//console.log(minA,minB,maxA,maxB);
	
	let mid = (minA + maxB) / 2;  // Always 208, but we'll compute it anyway
	let spread = d3.max( [mid - minA, mid - minB] )
	//console.log(spread);
	spread;
	
	let y = d3.scaleLinear()
				.domain([mid - spread, mid + spread])
				.range([h - margins.y, margins.y])
	
	//console.log(y(minA));
	//console.log(y(maxB));
	
	// x-axis: number of turns
	
	let minTurns = d3.min( data, function(d){return d.turns});
	let maxTurns = d3.max( data, function(d){return d.turns});
	
	let x = d3.scaleLinear()
				.domain([minTurns,maxTurns])
				.range([margins.x,w-margins.x])
	
	//console.log(x(minTurns));
	//console.log(x(maxTurns));
	// 
	
	let predictedP = function(d) {
		if (d.initial_state[0] == d.initial_state[1])
			return 0;
	
		if (d.initial_state[0] < d.initial_state[1])
			return d.winner == 0 ? -1 : 1;
		else
			return d.winner == 1 ? -1 : 1;
	}
	
	let color = d3.scaleOrdinal()
		.domain([-1,0,1])
		.range(["red","gray","green"])
	
	// wars
	let minWars = d3.min(data, function(d){return d.wars})
	let maxWars = d3.max(data, function(d){return d.wars})
	console.log(minWars,maxWars)
	
	let opacity = d3.scaleLinear()
		.domain([minWars,maxWars])
		.range([0.05,1.0])
	
	// Shrink the dots with the area of the graph, so it looks as crowded at any size
	let scale = Math.sqrt((w * h) / (1200 * 700));
	
	let radius = d3.scaleLinear()
		.domain([0,Math.sqrt(maxWars)])
		.range([3 * scale, 15 * scale])
	
	
	d3.select("#svg")
		.selectAll("circle")
		.data(data)
		.enter()
		.append("circle")
			.classed("datum", true )
			.attr("r",function(d){return radius(Math.sqrt(d.wars))})
			.attr("cx", function(d){return x(d.turns)})
			.attr("cy", function(d){return y(d.initial_state[0])})
//			.style("fill", function(d){return color(predictedP(d))}); 
			.style("fill", function(d){return d.winner == 0 ? "orange" : "purple"})
//			.style("opacity", function(d){return opacity(d.wars)})
			.on("mouseenter",touch ? null : showTooltip)
			.on("mouseleave",touch ? null : hideTooltip)
			.on("click",touch ? tapped : showCards)
}

function tapped(d) {
	hideTooltip();
	showCards(d);
	showTooltip(d);
}


function showTooltip(d) {
	d3.select("#tooltip")
		.html("Orange: " + d.initial_state[0] + "<br>"
			+ "Purple: " + d.initial_state[1] + "<br>" 
			+ "Turns: " + d.turns + "<br>" 
			+ "Wars: " + d.wars + "<br>"
			+ (touch ? "" : "(click to see cards)"))
		.style("display","block")
	
	// Keep the tooltip on the screen, and off the cards when they came up with the same tap
	let box = d3.select("#tooltip").node().getBoundingClientRect();
	let left = Math.max(0, Math.min(d3.event.clientX, document.documentElement.clientWidth - box.width - 4));
	let top = Math.max(0, Math.min(d3.event.clientY, window.innerHeight - box.height - 4));
	if (touch)
		top = Math.max(top, d3.select("#cards").node().getBoundingClientRect().bottom + 4);
	d3.select("#tooltip")
		.style("left", left + "px")
		.style("top", top + "px")
	
	
	d3.selectAll("circle.datum").filter(function(f){return f == d})
		.style("fill","yellow")
	
//	console.log(d3.event.screenX)
}

function hideTooltip() {
	d3.select("#tooltip")
		.style("display","none")
	
	d3.selectAll("circle.datum")
		.style("fill",function(d){return d.winner == 0 ? "orange" : "purple"})
}

function showCards(d) {
	
	// One row for each player when the cards are still readable that way, otherwise two rows of 13
	let perRow = (w - 20) / 26 - 4 >= 22 ? 26 : 13;
	let cardWidth = Math.min(40, (w - 20) / perRow - 4);
	
	d3.select("#cards")
		.style("display","inline-block")
	
	drawCards("#orange_cards", d.orange, "orange", cardWidth);
	drawCards("#purple_cards", d.purple, "purple", cardWidth);
}

// The suits, each drawn in a box 20 wide and 20 high
const suits = {
	"Hearts": "M10 18 C4 13 1 10 1 6.5 C1 3.5 3.2 2 5.5 2 C7.5 2 9.2 3.2 10 5 C10.8 3.2 12.5 2 14.5 2 C16.8 2 19 3.5 19 6.5 C19 10 16 13 10 18 Z",
	"Diamonds": "M10 1 L17.5 10 L10 19 L2.5 10 Z",
	"Spades": "M10 1 C13 5.5 19 8 19 12 C19 14.8 17 16 15 16 C13.3 16 12 15.2 11 14 L12.8 19 L7.2 19 L9 14 C8 15.2 6.7 16 5 16 C3 16 1 14.8 1 12 C1 8 7 5.5 10 1 Z",
	"Clubs": "M10 1 A4.3 4.3 0 0 1 13.6 7.7 A4.3 4.3 0 1 1 11 13.4 L12.8 19 L7.2 19 L9 13.4 A4.3 4.3 0 1 1 6.4 7.7 A4.3 4.3 0 0 1 10 1 Z"
};

// Small cards made to be read at a glance: the stronger the card, the deeper its color
function drawCards(row, hand, color, cardWidth) {
	let shade = d3.scaleLinear()
		.domain([0,12])
		.range([d3.interpolateRgb("white", color)(0.1), color])
	
	// White ink once a purple card gets dark. Orange never does.
	let ink = function(d) {
		return color == "purple" && d.value > 6 ? "white" : "black";
	}
	
	d3.select(row).selectAll("svg.card").remove()
	
	let card = d3.select(row)
		.selectAll("svg.card")
		.data(hand)
		.enter()
		.append("svg")
			.classed("card", true )
			.attr("viewBox", "0 0 40 52")
			.attr("width", cardWidth)
			.attr("height", cardWidth * 1.3)
			.attr("role", "img")
			.attr("aria-label", function(d){return d.card + " of " + d.suit})
	
	card.append("rect")
		.attr("x", 0.5)
		.attr("y", 0.5)
		.attr("width", 39)
		.attr("height", 51)
		.attr("rx", 5)
		.style("fill", function(d){return shade(d.value)})
		.style("stroke", color)
	
	card.append("text")
		.attr("x", 20)
		.attr("y", 27)
		.style("fill", ink)
		.text(function(d){return d.card == "10" ? "10" : d.card[0]})
	
	card.append("path")
		.attr("d", function(d){return suits[d.suit]})
		.attr("transform", "translate(13,33) scale(0.7)")
		.style("fill", ink)
}

function hideCards() {
	d3.select("#cards")
		.style("display","none")
	
	if (touch)
		hideTooltip();
}
