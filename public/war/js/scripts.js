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
	
	d3.selectAll("img.card").remove()
	
	d3.select("#orange_cards")
		.selectAll("img")
		.data(d.orange)
		.enter()
		.append("img")
			.classed("card", true )
			.attr("src", function(d) {
				return ("data/cards/" + d.card + "_of_" + d.suit + ".png").toLowerCase();
			})
			.attr("width", cardWidth)
		
	d3.select("#purple_cards")
		.selectAll("img")
		.data(d.purple)
		.enter()
		.append("img")
			.classed("card", true )
			.attr("src", function(d) {
				return ("data/cards/" + d.card + "_of_" + d.suit + ".png").toLowerCase();
			})
			.attr("width", cardWidth)

}

function hideCards() {
	d3.select("#cards")
		.style("display","none")
	
	if (touch)
		hideTooltip();
}
