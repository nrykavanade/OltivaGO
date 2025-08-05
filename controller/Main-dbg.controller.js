sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel"
], function(Controller, JSONModel) {
  "use strict";

  return Controller.extend("train.maintenance.controller.Main", {
    onInit: function() {
      //var oData = {
      //  incidents: [
      //    {incidentId: "INC001", trainId: "TR123", description: "Broken window", status: "open", date: "2025-07-20"},
      //    {incidentId: "INC002", trainId: "TR124", description: "Engine maintenance", status: "resolved", date: "2025-07-18"}
      //  ]
      //};
      //var oModel = new JSONModel(oData);
      
      var oModel = new sap.ui.model.json.JSONModel();
      oModel.loadData("mockdata/incidents.json");
      this.getView().setModel(oModel, "incidentModel");

      // Debug: log data after setting model
      console.log("Model data:", this.getView().getModel("incidentModel").getData());
    },

    onFilterIncidents: function () {
      var oView = this.getView();
      var sTrainId = oView.byId("trainIdInput").getValue();
      var sStatus = oView.byId("statusSelect").getSelectedKey();

      var aFiltered = oView.getModel("incidentModel").getData().incidents.filter(function (incident) {
        return (!sTrainId || incident.trainId.includes(sTrainId)) &&
               (!sStatus || incident.status === sStatus);
      });

      var oFilteredModel = new JSONModel({ incidents: aFiltered });
      this.getView().setModel(oFilteredModel, "incidentModel");
    }
  });
});
