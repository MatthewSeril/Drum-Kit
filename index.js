var drumPress = document.querySelectorAll(".drum").length;
for(var i = 0; i < drumPress; i++){
  document.querySelectorAll(".drum")[i].addEventListener("click", function(){

    var buttonInnerHtml = this.innerHTML;

      switch (buttonInnerHtml) {
        case "w":
            var audio = new Audio("sounds/crash.mp3");
            audio.play();
          break;
          case "a":
              var audio = new Audio("sounds/kick-bass.mp3");
              audio.play();
            break;
            case "s":
                var audio = new Audio("sounds/snare.mp3");
                audio.play();
              break;
              case "d":
                  var audio = new Audio("sounds/tom-1.mp3");
                  audio.play();
                break;
                case "j":
                    var audio = new Audio("sounds/tom-2.mp3");
                    audio.play();
                  break;
                  case "k":
                      var audio = new Audio("sounds/tom-3.mp3");
                      audio.play();
                    break;
                    case "l":
                        var audio = new Audio("sounds/tom-4.mp3");
                        audio.play();
                      break;
                      default:
                      console.log(event);

                      buttonAnimation(buttonInnerHtml);




}
  });
}

document.addEventListener("keydown", function(event){
if (event.key === "w") {
  var audio = new Audio("sounds/crash.mp3");
  audio.play();
}else if (event.key === "a") {
  var audio = new Audio("sounds/kick-bass.mp3");
  audio.play();
}else if (event.key === "s") {
  var audio = new Audio("sounds/snare.mp3");
  audio.play();
}else if (event.key === "d") {
  var audio = new Audio("sounds/tom-1.mp3");
  audio.play();
}else if (event.key === "j") {
  var audio = new Audio("sounds/tom-2.mp3");
  audio.play();
}else if (event.key === "k") {
  var audio = new Audio("sounds/tom-3.mp3");
  audio.play();
}else if (event.key === "l") {
  var audio = new Audio("sounds/tom-4.mp3");
  audio.play();
}

buttonAnimation(event.key);

})


function buttonAnimation(currentKey){

  var activeButton = document.querySelector("." + currentKey)

  if(activeButton){
    activeButton.classList.add("pressed");

    setTimeout(function(){
        activeButton.classList.remove("pressed");
    }, 100);
  }

}
