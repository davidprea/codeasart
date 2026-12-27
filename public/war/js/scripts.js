let h = 700;
let w = 1200;

function loaded() {
	d3.select("#svg")
		.attr("width", w)
		.attr("height", h);
		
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
	
	let radius = d3.scaleLinear()
		.domain([0,Math.sqrt(maxWars)])
		.range([3,15])
	
	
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
			.on("mouseenter",showTooltip)
			.on("mouseleave",hideTooltip)
			.on("click",showCards)
		
			
}


function showTooltip(d) {
	d3.select("#tooltip")
		.html("Orange: " + d.initial_state[0] + "<br>"
			+ "Purple: " + d.initial_state[1] + "<br>" 
			+ "Turns: " + d.turns + "<br>" 
			+ "Wars: " + d.wars + "<br>"
			+ "(click to see cards)")
		.style("display","block")
		.style("left", d3.event.pageX + "px")
		.style("top", d3.event.pageY + "px")
	
	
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
			.attr("width", w / 30)
		
	d3.select("#purple_cards")
		.selectAll("img")
		.data(d.purple)
		.enter()
		.append("img")
			.classed("card", true )
			.attr("src", function(d) {
				return ("data/cards/" + d.card + "_of_" + d.suit + ".png").toLowerCase();
			})
			.attr("width", w / 30)

}

function hideCards() {
	d3.select("#cards")
		.style("display","none")
}
