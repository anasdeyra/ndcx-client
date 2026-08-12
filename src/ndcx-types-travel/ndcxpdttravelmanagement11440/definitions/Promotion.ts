import { Remark1 } from "./Remark1";

/**
 * Promotion
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface Promotion {
    /** CodeType|xs:token */
    Code?: string;
    /** ID_Type|xs:token */
    OwnerID?: string;
    /** NameType|xs:token */
    URL?: string;
    /** Remark[] */
    Remark?: Array<Remark1>;
}
