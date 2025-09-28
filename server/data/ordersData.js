// server/data/ordersData.js (FIXED)

export const orders = [
  {

    userId: "68591d36daf423db94fa8f4f",
    items: [
      {
        // FIX: Replaced dummyProducts[0] with its string _id: "1"
        product: "1", 
        quantity: 1,
        size: "50ml",
        _id: "685a5bbfaff57babcdfcc172",
      },
      {
        // FIX: Replaced dummyProducts[3] with its string _id: "4" (assuming it was the 4th item in the list)
        // NOTE: We rely on the product ID being correctly mapped to the 4th item in your productsData.js
        product: "4", 
        quantity: 2,
        size: "100ml",
        _id: "685a5bbfaff57babcdfcc173",
      },
    ],
    amount: 40.6,
    // FIX: Replaced dummyAddress[0] with its string _id
    address: "67b5b9e54ea97f71bbc196a0",
    status: "Out for delivery",
    paymentMethod: "COD",
    isPaid: false,
    createdAt: "2025-06-24T08:03:11.197+00:00",
    updatedAt: "2025-06-24T11:02:04.631+00:00",
    __v: 0,
  },
  {

    userId: "68591d36daf423db94fa8f4f",
    items: [
      {
        // FIX: Replaced dummyProducts[8] with its string _id: "9"
        product: "9", 
        quantity: 1,
        size: "30ml",
        _id: "685a5bbfaff57babcdfcc175",
      },
      {
        // FIX: Replaced dummyProducts[24] with its string _id: "25"
        product: "25", 
        quantity: 3,
        size: "400ml",
        _id: "685a5bbfaff57babcdfcc176",
      },
    ],
    amount: 85.0,
    // FIX: Replaced dummyAddress[0] with its string _id
    address: "67b5b9e54ea97f71bbc196a0",
    status: "Delivered",
    paymentMethod: "Online",
    isPaid: true,
    createdAt: "2025-07-01T09:15:45.197+00:00",
    updatedAt: "2025-07-01T11:30:04.631+00:00",
    __v: 0,
  },
];