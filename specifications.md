Spec:

    BE: GeneralApi
    FE: Angular + BootstrapCSS
    DB: MySQL

Tables:
    -users: ID, name, email, passwd, role, reg, last, status
    -pizzas: ID, title, desc, ckal, price, image, status
    -orders: ID, userID, date, shipMode, priceMode, status