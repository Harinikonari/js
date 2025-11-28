 /*let day=3;
switch(day){
    case 1:
      console.log("it is monday");
      break;
      case 2:
      console.log("it is tuesday");
      break;
      case 3:
      console.log("it is wednesday");
      break;
      case 4:
      console.log("it is thursday");
      break;
      case 5:
      console.log("it is friday");
      break;
      case 6:
      console.log("it is saturday");
      break;
      case 7:
      console.log("it is sunday");
      break;
} */

      let score=30;
      let grade;
      switch(true){
        case score>=90:
           grade="A";
           break;
           case score>=80:
           grade="B";
           break;
           case score>=70:
           grade="c";
           break;
           case score>=60:
           grade="d";
           break;
           default:
            grade="F";
      }
           console.log(grade);