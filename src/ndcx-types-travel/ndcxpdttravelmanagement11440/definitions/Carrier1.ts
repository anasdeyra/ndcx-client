import { Alliance7 } from "./Alliance7";

/**
 * Carrier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Carrier1 {
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    AirlineDesigCode?: string;
    /** IndType|xs:boolean */
    DuplicateDesigInd?: boolean;
    /** NameType|xs:token */
    Name?: string;
    /** Alliance */
    Alliance?: Alliance7;
}
