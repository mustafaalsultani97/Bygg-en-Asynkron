//Steg 1: Verifiera kund
const kundData = [
  { id: 1, namn: "stefan" },
  { id: 2, namn: "erik" },
];
const verifyCustomer = (custumerId) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (custumerId) {
        resolve("foo");
      } else {
        return (reject = new error("Kund saknas", custumerId));
      }
    }, 300);
  });

  // skapa mockdata senare

  const exist = []
  const checkStock = (items) => {
    setTimeout(() => {
      items.filter((item) => {
        exist.push(item)
      })
      return exist
    }, 800);
  }
  
  const processPayment = (total) => {
    if (total > 500) {
      throw new Error("Insufficent funds")
    } else{
      return console.log("Betalningen lyckades" + total);
    }
  }