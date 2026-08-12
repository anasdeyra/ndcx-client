import { OrderAssociations } from "./OrderAssociations";

/**
 * Results
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Results4 {
    /** IATA_CodeType|xs:string|pattern */
    Code?: string;
    /** Associations */
    Associations?: OrderAssociations;
}
