function main(str) {
  const strLength = str.length;
  if (strLength > 10) {
    return str[0] + (strLength - 2) + str[strLength - 1];
  } else {
    return str;
  }

}

let str = "internationalization";


console.log(main("internationalization"));
