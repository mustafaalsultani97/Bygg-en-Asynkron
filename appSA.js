// Verifiera kund i en asynkron hjälpfunktion

const verifyCustomer = (customerId) => new Promise((resolve, reject) => {
    setTimeout(() => {
        if (!customerId) {
            return reject (new Error ("Customer missing"))
        }
        resolve ( {id: customerId.id, name: customerId.name})
    }, 600)
})

//Kontrollera lager i en asynkron hjälpfunktion

const checkStock = (items) => new Promise((resolve, reject) => {
    setTimeout(() => {
        const available = items.filter((item) => item.inStock)
        if(available.length === 0){
            return reject (new Error("Item unavailable"))
        }
        resolve (available)
    }, 800)
})

// Genoför betalning i en asynkron hjälpfunktion

const processPayment = (total) => new Promise((resolve, reject) => {
    setTimeout(() => {
        if (total > 500) {
            return reject (new Error("Insufficient funds"))
        }
        resolve(total)
    }, 0);
})

// Koppla ihop flödet med master funktion asynkront

//Nästintill kopierad från lösningen

const placeOrder = async (customerId, items) => {
    try{
    const [customer, itemsInStock] = await Promise.all([
        verifyCustomer(customerId),
        checkStock(items)
    ])

    const total = itemsInStock.reduce((sum, item) => sum + item.price, 0)
    const receipt = await processPayment(total)
    return { customer: customer.name, receipt}
    } catch (error) {
        console.error ("Order failed: ", error.message)
        return null
    } finally {
        console.log("Order session closed");
    }
}

//Bonusuppgiften

const processedOrder = async (customer, cart) => {
    return placeOrder(customer, cart)
        .then((order) => {
            if (order === null) {
                console.error("Order did not get placed")
                return null
            } else {
                return order
            }
        }).catch((error) => {
            console.error(error.message)
            return null
        })
}

// mock data

const kunder = [
  {id: 1, name: "Janne"},
  {id: 2, name: "Kalle"},
  {id: 3, name: "Bengt"},
  {id: 4, name: "Göran"}
]

const lager = [
  {id: 1, inStock: true, price: 100 },
  {id: 2, inStock: true, price: 100 },
  {id: 3, inStock: false, price: 100 },
  {id: 4, inStock: true, price: 100 }
]

//Testing för att kalla på den

const result = processedOrder(kunder[1], lager)
console.log(result);
