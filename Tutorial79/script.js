let num = "24ksd";

try {
  num = Number(num);
  console.log(num);
  return true;
} catch (error) {
  console.log("error : ", error);
  return false;
} finally {
  console.log("closing the db");
}
