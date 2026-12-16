import { IDataObject, IExecuteFunctions } from 'n8n-workflow';
import { cloudListCustomers, cloudGetCustomer, cloudCreateCustomer, cloudUpdateCustomer, cloudDeleteCustomer } from './artsoft-cloud/customers';
import { cloudListSuppliers, cloudGetSupplier, cloudCreateSupplier, cloudUpdateSupplier, cloudDeleteSupplier } from './artsoft-cloud/suppliers';
import { cloudListProducts, cloudGetProduct, cloudCreateProduct, cloudUpdateProduct, cloudDeleteProduct } from './artsoft-cloud/products';
import { cloudListBillings, cloudListBillingsBySaftType, cloudListPurchases, cloudListPurchasesBySaftType, cloudGetDocument, cloudCreateDocumentHeader, cloudUpdateDocument, cloudDeleteDocument } from './artsoft-cloud/documents';
import { cloudListDocumentLines, cloudGetDocumentLine, cloudCreateDocumentLine, cloudUpdateDocumentLine, cloudDeleteDocumentLine } from './artsoft-cloud/document-lines';
import { cloudListSalespersons, cloudGetSalesperson, cloudCreateSalesperson, cloudUpdateSalesperson, cloudDeleteSalesperson } from './artsoft-cloud/salespersons';
import { cloudListCustomerAccounts, cloudListSupplierAccounts, cloudGetCurrAccount, cloudCreateCurrAccountEntry, cloudCreateCurrAccountRegul, cloudUpdateCurrAccount, cloudDeleteCurrAccount } from './artsoft-cloud/curr-account';

export type OperationHandler = (
	this: IExecuteFunctions,
	i: number,
) => Promise<Record<string, unknown> | IDataObject[]>;

export const operations: Record<string, OperationHandler> = {
	// Cloud — Customers
	cloudListCustomers,
	cloudGetCustomer,
	cloudCreateCustomer,
	cloudUpdateCustomer,
	cloudDeleteCustomer,

	// Cloud — Suppliers
	cloudListSuppliers,
	cloudGetSupplier,
	cloudCreateSupplier,
	cloudUpdateSupplier,
	cloudDeleteSupplier,

	// Cloud — Products
	cloudListProducts,
	cloudGetProduct,
	cloudCreateProduct,
	cloudUpdateProduct,
	cloudDeleteProduct,

	// Cloud — Documents
	cloudListBillings,
	cloudListBillingsBySaftType,
	cloudListPurchases,
	cloudListPurchasesBySaftType,
	cloudGetDocument,
	cloudCreateDocumentHeader,
	cloudUpdateDocument,
	cloudDeleteDocument,

	// Cloud — Document Lines
	cloudListDocumentLines,
	cloudGetDocumentLine,
	cloudCreateDocumentLine,
	cloudUpdateDocumentLine,
	cloudDeleteDocumentLine,

	// Cloud — Salespersons
	cloudListSalespersons,
	cloudGetSalesperson,
	cloudCreateSalesperson,
	cloudUpdateSalesperson,
	cloudDeleteSalesperson,

	// Cloud — Current Account
	cloudListCustomerAccounts,
	cloudListSupplierAccounts,
	cloudGetCurrAccount,
	cloudCreateCurrAccountEntry,
	cloudCreateCurrAccountRegul,
	cloudUpdateCurrAccount,
	cloudDeleteCurrAccount,
};

