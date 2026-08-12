import { DisclosureList2 } from "./DisclosureList2";

/**
 * OperatingCarrierInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface OperatingCarrierInfo6 {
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
    Disclosure?: DisclosureList2;
}
