var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window");

	// Initialize the video element: turn off autoplay and looping
	video = document.querySelector("#player1");
	video.autoplay = false;
	video.loop = false;
	console.log("Auto play is set to " + video.autoplay);
	console.log("Loop is set to " + video.loop);

	// Play: play the video and update the volume information
	document.querySelector("#play").addEventListener("click", function() {
		console.log("Play Video");
		video.play();
		document.querySelector("#volume").innerHTML = Math.round(video.volume * 100) + "%";
	});

	// Pause
	document.querySelector("#pause").addEventListener("click", function() {
		console.log("Pause Video");
		video.pause();
	});

	// Slow down by 10% each click
	document.querySelector("#slower").addEventListener("click", function() {
		video.playbackRate *= 0.9;
		console.log("New speed is " + video.playbackRate);
	});

	// Speed up proportionally (undoes one slow down)
	document.querySelector("#faster").addEventListener("click", function() {
		video.playbackRate /= 0.9;
		console.log("New speed is " + video.playbackRate);
	});

	// Skip ahead 10 seconds; go back to the start if past the end
	document.querySelector("#skip").addEventListener("click", function() {
		console.log("Original location " + video.currentTime);
		if (video.currentTime + 10 < video.duration) {
			video.currentTime += 10;
		} else {
			video.currentTime = 0;
			console.log("Going back to beginning");
		}
		console.log("New location " + video.currentTime);
	});

	// Mute / unmute and update the button text
	document.querySelector("#mute").addEventListener("click", function() {
		if (video.muted) {
			video.muted = false;
			this.innerHTML = "Mute";
			console.log("Unmuted");
		} else {
			video.muted = true;
			this.innerHTML = "Unmute";
			console.log("Muted");
		}
	});

	// Volume slider: change volume and update the volume information
	document.querySelector("#slider").addEventListener("change", function() {
		video.volume = this.value / 100;
		document.querySelector("#volume").innerHTML = this.value + "%";
		console.log("The current value is " + video.volume);
	});

	// Old School: add the existing oldSchool class
	document.querySelector("#vintage").addEventListener("click", function() {
		video.classList.add("oldSchool");
		console.log("Old School");
	});

	// Original: remove the oldSchool class
	document.querySelector("#orig").addEventListener("click", function() {
		video.classList.remove("oldSchool");
		console.log("Original");
	});
});
