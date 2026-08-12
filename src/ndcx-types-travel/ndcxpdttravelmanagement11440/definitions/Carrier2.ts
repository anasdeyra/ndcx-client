import { Alliance10 } from "./Alliance10";

/**
 * Carrier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Carrier2 {
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    AirlineDesigCode?: string;
    /** IndType|xs:boolean */
    DuplicateDesigInd?: boolean;
    /** NameType|xs:token */
    Name?: string;
    /** Alliance */
    Alliance?: Alliance10;
}
