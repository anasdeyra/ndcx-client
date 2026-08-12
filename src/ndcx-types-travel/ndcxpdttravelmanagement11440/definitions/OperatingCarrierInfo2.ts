import { DisclosureList } from "./DisclosureList";

/**
 * OperatingCarrierInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface OperatingCarrierInfo2 {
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
    Disclosure?: DisclosureList;
}
