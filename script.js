let Phones = ["Oppo reno 11", "Oppo reno 12", "Oppo reno 13"];
let phonesprice = [12000, 13000, 14000];
let phonesQnt = [5, 3, 6];
console.table(Phones);
console.table(phonesprice);
console.table(phonesQnt);
function Showphones() {
  console.clear();
  console.table(Phones);
  console.table(phonesprice);
  console.table(phonesQnt);
}
function addnewphone() {
  let newPhonename = prompt("Enter New phone name");
  let phoneprice = +prompt("Enter new phone Price")
  let phoneQnt = +prompt("Enter New phone Qnt")
  Phones.push(newPhonename);
  phonesprice.push(phoneprice)
  phonesQnt.push(phoneQnt)
  console.table(Phones);
  Showphones();
}
function Deletephone() {
  let deletephone = +prompt("Enter phone index you want to delete");
  let deletephoneprice = +prompt("Enter Price index you want to delete Price")
  let deletephoneQnt = +prompt("Enter phone index you want to delete Qnt")
  Phones.splice(deletephone, 1);
  phonesprice.splice(deletephoneprice, 1);
  phonesQnt.splice(deletephoneQnt, 1);
  console.table(Phones);
  Showphones();
}
function Updatephone() {
  let Updatephone = +prompt("Enter phone index to delete");
  let Updatename = prompt("Enter new name to phone");
  let Updatephoneprice = +prompt("Enter phone price index to delete");
  let Updateprice = +prompt("Enter new price to phone");
  let UpdatephoneQnt = +prompt("Enter phone Qnt index to delete");
  let UpdateQnt = +prompt("Enter new Qnt to phone");
  Phones[Updatephone] = Updatename;
  phonesprice[Updatephoneprice] = Updateprice;
  phonesQnt[UpdatephoneQnt] = UpdateQnt;
  console.table(Phones);
  Showphones();
}
