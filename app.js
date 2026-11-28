
const kunder = [
  {id: 1, name: "Janne", balance: 1500},
  {id: 2, name: "Kalle", balance: 500},
  {id: 3, name: "Bengt", balance: 1200},
  {id: 4, name: "Göran", balance: 800}
]

const lager = [
  {id: 1,inStock: true, price: 200 },
  {id: 2,inStock: true, price: 500 },
  {id: 3,inStock: false, price: 100 },
  {id: 4,inStock: true, price: 2000 }
]

const janne = kunder[0]
const janneItem = lager.slice(0, 1)

//Steg 1: Verifiera kund 
const verifyCustomer = (custumerId) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (custumerId) {
        resolve({ id: custumerId.id, name: custumerId.name});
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
/* 
const placeOrder = async (customerId, cartItems) => {
  try {
    const [customer, validItems] = await Promise.all([
      verifyCustomer(customerId),
      checkStock(cartItems)
    ]);

    const total = validItems.reduce((sum, item) => sum + item.price, 0);
    const receipt = await processPayment(total);
    return { customer: customer.name, receipt };
  } catch (error) {
    console.error("Order failed:", error.message);
    return null;
  } finally {
    console.log("Order session closed");
  }
};
 */

//////////////////




/*
// Reference solution combining all 4 steps
const verifyCustomer = (customerId) => new Promise((resolve, reject) => {
  setTimeout(() => {
    if (!customerId) return reject(new Error("Missing customer ID"));
    resolve({ id: customerId, name: "Alex" });
  }, 600);
});

const checkStock = (items) => new Promise((resolve, reject) => {
  setTimeout(() => {
    const available = items.filter((item) => item.inStock);
    if (available === false) return reject(new Error("All items out of stock"));
    resolve(available);
  }, 800);
});

const processPayment = (total) => new Promise((resolve, reject) => {
  setTimeout(() => {
    if (total > 500) return reject(new Error("Insufficient funds"));
    resolve({ receiptId: "REC-992", paid: total });
  }, 500);
}); 
*/
const placeOrder = async (customerId, cartItems) => {
  try {
    const [customer, validItems] = await Promise.all([
      verifyCustomer(customerId),
      checkStock(cartItems)
    ]);

    const total = validItems.reduce((sum, item) => sum + item.price, 0);
    const receipt = await processPayment(total);
    return { customer: customer.name, receipt };
  } catch (error) {
    console.error("Order failed:", error.message);
    return null;
  } finally {
    console.log("Order session closed");
  }
};


console.log(placeOrder(janne, janneItem));



