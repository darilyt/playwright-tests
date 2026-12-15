export const regularUser = {
    // email: 'customer@practicesoftwaretesting.com', 
    // password: 'welcome01',
    // name: 'Jane Doe',

    email: process.env.USER_EMAIL!,
    password: process.env.USER_PASSWORD!,
    name: process.env.USER_NAME!,

    userCountry: 'Ukraine',
    userPostalCode: '01001',
    userHouseNumber: '1',
    //userStreet: 'Khreshchatyk',
    //userCity: 'Kyiv',
    //userState: 'Kyiv city',

    cardNumber: '1111-1111-1111-1111',
    cardCVV: '111',
    cardHolder: 'any name '
};