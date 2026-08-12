import { OrderAssociations1 } from "./OrderAssociations1";

/**
 * Results
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Results10 {
    /** IATA_CodeType|xs:string|pattern */
    Code?: string;
    /** Associations */
    Associations?: OrderAssociations1;
}
