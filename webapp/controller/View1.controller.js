sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("z02crep042.controller.View1", {
        onInit: function () {
    var oModel = new sap.ui.model.json.JSONModel();

    oModel.loadData(sap.ui.require.toUrl("z02crep042/model/quotation.json"));

    this.getView().setModel(oModel, "quotation");
},
onToggleCustomer: function () {

    var oModel = this.getView().getModel("quotation");

    var bVisible = oModel.getProperty("/ui/customerExpanded");

    oModel.setProperty(
        "/ui/customerExpanded",
        !bVisible
    );
},

onToggleService: function () {

    var oModel = this.getView().getModel("quotation");

    var bVisible = oModel.getProperty("/ui/serviceExpanded");

    oModel.setProperty(
        "/ui/serviceExpanded",
        !bVisible
    );
},

onToggleAttachment: function () {

    var oModel = this.getView().getModel("quotation");

    var bVisible = oModel.getProperty("/ui/attachmentExpanded");

    oModel.setProperty(
        "/ui/attachmentExpanded",
        !bVisible
    );
}
    });
});