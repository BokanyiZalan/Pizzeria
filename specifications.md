Spec:

    BE: GeneralApi
    FE: Angular + BootstrapCSS
    DB: MySQL

Tables:
    -users: ID, name, email, passwd, role, reg, last, status
    -pizzas: ID, title, desc, ckal, price, image, status
    -orders: ID, userID, date, shipMode, payMode, status
    -orderItems: ID, orderID, pizzaID, amount, price

Role:

-user: reg, login, logout, passwdUpdate, profileUpdate, pizzalist, cart, order, ordersHistory
-admin: login, logout, passwdUpdate, profileUpdate, pizzaCRUD, usersCRUD, ordersCRUD, stat

File upload: pizzas (1 img / pizza)

Email sending: registration, order, order statusChange

Responsive: deskTop, tablet, mobile

Theme: light / dark

Services:
    -api
    -auth
    -message
    -theme