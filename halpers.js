export  const findTime = (forSpeed, hard) => { 
    if ( forSpeed && hard===1) {
      return 60
    } else if ( forSpeed && hard===2){
      return 120
    } else if (forSpeed && hard===3){
      return 180
    } else if (forSpeed && hard===4){
     return 240
    } else if (forSpeed && hard===5){
      return 300
    } else {
      return 0
    }  
  }