import { Disclosure3 } from "./Disclosure3";

/**
 * OperatingCarrierInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface OperatingCarrierInfo5 {
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    CarrierDesigCode?: string;
    /** NameType|xs:token */
    CarrierName?: string;
    /** FlightNumberTextType|xs:string|pattern */
    OperatingCarrierFlightNumberText?: string;
    /** RBD_CodeType|RBD_CodeContentType */
    RBD_Code?: string;
    /** OperationalSuffixTextType|xs:string|length */
    OperationalSuffixText?: string;
    /** Disclosure */
    Disclosure?: Disclosure3;
}
