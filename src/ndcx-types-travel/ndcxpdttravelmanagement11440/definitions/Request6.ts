import { OrderFilterCriteria } from "./OrderFilterCriteria";

/**
 * Request
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface Request6 {
    /** OrderFilterCriteria */
    OrderFilterCriteria?: OrderFilterCriteria;
    /** OrdRetrieveParamsType */
    OrderRetrieveParameters?: string;
}
