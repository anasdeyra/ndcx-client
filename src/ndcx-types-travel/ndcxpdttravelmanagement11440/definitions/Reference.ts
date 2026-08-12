import { TxnDatas } from "./TxnDatas";

/**
 * Reference
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Reference {
    /** xs:string */
    ACS_TxnReference?: string;
    /** xs:string */
    SPM_TxnReference?: string;
    /** xs:string */
    OriginalTransactionID?: string;
    /** xs:dateTime */
    TrxTimestamp?: Date;
    /** UniqueStringID_SimpleType|xs:string|minLength */
    TxnDescription?: string;
    /** TxnDatas */
    TxnDatas?: TxnDatas;
}
