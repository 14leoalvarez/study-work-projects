
CREATE TABLE Dish (
    dishID INT PRIMARY KEY,
    dishName VARCHAR(100),
    cuisineType VARCHAR(50),
    mealType VARCHAR(50),
    price DECIMAL(5,2)
);

CREATE TABLE Ingredient (
    ingredientID INT PRIMARY KEY,
    ingredientName VARCHAR(100),
    calories INT,
    cholesterol INT,
    sodium INT,
    protein INT,
    carbohydrates INT,
    peanutAllergen BOOLEAN,
    eggAllergen BOOLEAN
);

CREATE TABLE Convert_To_Grams (
    unitName VARCHAR(50) PRIMARY KEY,
    gramsEquivalent DECIMAL(10,2)
);

CREATE TABLE Supplier (
    supplierID INT PRIMARY KEY,
    supplierName VARCHAR(100),
    phoneNumber VARCHAR(20)
);

CREATE TABLE Driver (
    driverID INT PRIMARY KEY,
    driverName VARCHAR(100),
    vehicleType VARCHAR(50)
);

CREATE TABLE Customer (
    customerID INT PRIMARY KEY,
    customerName VARCHAR(100),
    eventLocation VARCHAR(100)
);

CREATE TABLE Deliver_Batch (
    batchID VARCHAR(50) PRIMARY KEY,
    batchDate DATE,
    timeSlot VARCHAR(50),
    driverID INT,
    FOREIGN KEY (driverID) REFERENCES Driver(driverID)
);

CREATE TABLE Dish_Ingredient (
    dishID INT,
    ingredientID INT,
    quantity DECIMAL(10,2),
    unitName VARCHAR(50),
    PRIMARY KEY (dishID, ingredientID),
    FOREIGN KEY (dishID) REFERENCES Dish(dishID),
    FOREIGN KEY (ingredientID) REFERENCES Ingredient(ingredientID),
    FOREIGN KEY (unitName) REFERENCES Convert_To_Grams(unitName)
);

CREATE TABLE Catering_Order (
    orderID INT PRIMARY KEY,
    customerID INT,
    batchID VARCHAR(50),
    orderDate DATE,
    FOREIGN KEY (customerID) REFERENCES Customer(customerID),
    FOREIGN KEY (batchID) REFERENCES Deliver_Batch(batchID)
);

CREATE TABLE Catering_Order_Item (
    orderID INT,
    dishID INT,
    quantity INT,
    PRIMARY KEY (orderID, dishID),
    FOREIGN KEY (orderID) REFERENCES Catering_Order(orderID),
    FOREIGN KEY (dishID) REFERENCES Dish(dishID)
);

-- Required Queries

-- 1. Find ingredients for a specific dish
SELECT d.dishName, i.ingredientName
FROM Dish d
JOIN Dish_Ingredient di ON d.dishID = di.dishID
JOIN Ingredient i ON di.ingredientID = i.ingredientID
WHERE d.dishName = 'Chicken Fried Rice';

-- 2. Calculate total protein for a dish
SELECT d.dishName,
SUM((i.protein * di.quantity * c.gramsEquivalent) / 100) AS totalProtein
FROM Dish d
JOIN Dish_Ingredient di ON d.dishID = di.dishID
JOIN Ingredient i ON di.ingredientID = i.ingredientID
JOIN Convert_To_Grams c ON di.unitName = c.unitName
WHERE d.dishName = 'Chicken Fried Rice'
GROUP BY d.dishName;

-- 3. Find dishes using ingredients high in protein
SELECT DISTINCT d.dishName
FROM Dish d
JOIN Dish_Ingredient di ON d.dishID = di.dishID
JOIN Ingredient i ON di.ingredientID = i.ingredientID
WHERE i.protein >= 20;


-- 4. Find all catering orders scheduled for a specific date
SELECT co.orderID, c.customerName, co.orderDate
FROM Catering_Order co
JOIN Customer c ON co.customerID = c.customerID
WHERE co.orderDate = '2026-05-01';

-- 5. Show all dishes included in each catering order
SELECT co.orderID, d.dishName, coi.quantity
FROM Catering_Order co
JOIN Catering_Order_Item coi ON co.orderID = coi.orderID
JOIN Dish d ON coi.dishID = d.dishID
ORDER BY co.orderID;
