sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (
    Controller,
    JSONModel,
    MessageToast
) {
    "use strict";

    return Controller.extend(
        "z02crep042.controller.View1",
        {

            onInit: function () {

                var oModel = new JSONModel();

                oModel.loadData(
                    sap.ui.require.toUrl(
                        "z02crep042/model/quotation.json"
                    )
                );

                this.getView().setModel(
                    oModel,
                    "quotation"
                );
            },

            onToggleCustomer: function () {

                var oModel =
                    this.getView().getModel("quotation");

                oModel.setProperty(
                    "/ui/customerExpanded",
                    !oModel.getProperty(
                        "/ui/customerExpanded"
                    )
                );
            },

            onToggleService: function () {

                var oModel =
                    this.getView().getModel("quotation");

                oModel.setProperty(
                    "/ui/serviceExpanded",
                    !oModel.getProperty(
                        "/ui/serviceExpanded"
                    )
                );
            },

            onToggleAttachment: function () {

                var oModel =
                    this.getView().getModel("quotation");

                oModel.setProperty(
                    "/ui/attachmentExpanded",
                    !oModel.getProperty(
                        "/ui/attachmentExpanded"
                    )
                );
            },

            onFileChange: function (oEvent) {

                var oFile =
                    oEvent.getParameter("files")[0];

                if (oFile) {

                    this._selectedFile = oFile;

                    MessageToast.show(
                        "Selected : " +
                        oFile.name
                    );
                }
            },

            onUploadFile: function () {

                if (!this._selectedFile) {

                    MessageToast.show(
                        "Please select a file"
                    );

                    return;
                }

                var oModel =
                    this.getView().getModel(
                        "quotation"
                    );

                var aAttachments =
                    oModel.getProperty(
                        "/attachments"
                    ) || [];

                aAttachments.push({
                    selected: true,
                    fileName:
                        this._selectedFile.name
                });

                oModel.setProperty(
                    "/attachments",
                    aAttachments
                );

                MessageToast.show(
                    "File uploaded successfully"
                );

                this.byId(
                    "fileUploader"
                ).clear();

                this._selectedFile = null;
            },

            onDeleteAttachment: function (
                oEvent
            ) {

                var oItem =
                    oEvent.getSource()
                    .getParent()
                    .getParent();

                var sPath =
                    oItem
                    .getBindingContext(
                        "quotation"
                    )
                    .getPath();

                var iIndex =
                    parseInt(
                        sPath.split("/").pop(),
                        10
                    );

                var oModel =
                    this.getView().getModel(
                        "quotation"
                    );

                var aAttachments =
                    oModel.getProperty(
                        "/attachments"
                    );

                aAttachments.splice(
                    iIndex,
                    1
                );

                oModel.setProperty(
                    "/attachments",
                    aAttachments
                );

                MessageToast.show(
                    "Attachment deleted"
                );
            }
        }
    );
});