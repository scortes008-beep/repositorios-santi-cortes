onEvent("button1", "click", function( ) {
  timedLoop(100, function() {
    setProperty("screen1", "background-color", rgb(randomNumber(0, 255), randomNumber(0, 255), randomNumber(0, 255), 0.25));
  });
});
onEvent("music", "click", function( ) {
  playSound("Sleigh-Ride-(Indian-Christmas-Remix).mp3", false);
});
onEvent("text_input2", "input", function( ) {
  setProperty("screen1", "image", "assets/imagen-india.jpg");
});
