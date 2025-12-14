sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel",
  ],
  function (Controller, MessageToast, JSONModel) {
    "use strict";

    return Controller.extend("UI5Project2.controllers.detail", {
      onInit: function () {
        // Creating local JSON model for detail page
        var oModel = new JSONModel();
        this.getView().setModel(oModel);

        // Attaching route
        var oRouter = this.getOwnerComponent().getRouter();
        oRouter
          .getRoute("detail")
          .attachPatternMatched(this._onRouteMatched, this);
      },

      // _onRouteMatched: function (oEvent) {
      //     var sProductId = oEvent.getParameter("arguments").productId;
      //     var oModel = this.getView().getModel();

      //     fetch(
      //         "https://services.odata.org/V4/Northwind/Northwind.svc/Products(" +
      //         sProductId +
      //         ")?$format=json"
      //     )
      //         .then(response => response.json())
      //         .then(data => {
      //             oModel.setData(data);
      //         })
      //         .catch(err => {
      //             console.error("Failed to fetch product details", err);
      //             MessageToast.show("Error loading product details");
      //         });
      // },

      _onRouteMatched: function (oEvent) {
        var sProductId = oEvent.getParameter("arguments").productId;
        var oModel = this.getView().getModel();

        fetch(
          "https://services.odata.org/V4/Northwind/Northwind.svc/Products(" +
            sProductId +
            ")?$format=json"
        )
          .then((response) => response.json())
          .then((data) => {
            oModel.setData(data);

            // Setting binding context
            this.getView().bindElement("/");
          })
          .catch((err) => {
            MessageToast.show("Error loading product details");
          });
      },

      onNavBack: function () {
        var oRouter = this.getOwnerComponent().getRouter();
        oRouter.navTo("main");
      },
    });
  }
);
