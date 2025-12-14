sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, MessageToast, JSONModel, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("UI5Project2.controllers.main", {
        onInit: function () {
            // Model setup and data loading in controller
            var oModel = new JSONModel();
            this.getView().setModel(oModel, "products");
            this._loadData(oModel);
        },

        _loadData: function (oModel) {
            fetch("https://services.odata.org/V4/Northwind/Northwind.svc/Products?$format=json")
                .then((response) => response.json())
                .then((data) => {
                    oModel.setData({ products: data.value });
                })
                .catch((err) => {
                    console.error("Failed to fetch Northwind data", err);
                    oModel.setData({ products: [] });
                    MessageToast.show("Error loading data. Please try again.");
                });
        },

        onSearch: function (oEvent) {
            var sQuery = oEvent.getParameter("newValue");
            var oBinding = this.byId("productTable").getBinding("items");
            if (sQuery) {
                var oFilter = new Filter("ProductName", FilterOperator.Contains, sQuery);
                oBinding.filter([oFilter]);
            } else {
                oBinding.filter([]);
            }
        },

        onItemPress: function (oEvent) {
            var oItem = oEvent.getSource();
            var oContext = oItem.getBindingContext("products");

            this.getOwnerComponent().getRouter().navTo("detail", {
                productId: oContext.getProperty("ProductID")
            });
        },

        // For POST request
        // onCreateProduct: function () {
        //     var oNewProduct = {
        //         ProductName: "New Test Product",
        //         UnitPrice: 19.99,
        //         UnitsInStock: 100,
        //         // Add other required fields as per OData schema
        //         SupplierID: 1,
        //         CategoryID: 1
        //     };
        //     fetch("https://services.odata.org/V4/Northwind/Northwind.svc/Products", {
        //         method: "POST",
        //         headers: { "Content-Type": "application/json" },
        //         body: JSON.stringify(oNewProduct)
        //     })
        //         .then((response) => {
        //             if (response.ok) {
        //                 MessageToast.show("Product created!");
        //                 this._loadData(this.getView().getModel("products"));
        //             } else {
        //                 throw new Error("POST failed");
        //             }
        //         })
        //         .catch((err) => {
        //             console.error("POST error:", err);
        //             MessageToast.show("Error creating product.");
        //         });
        // }
    });
});