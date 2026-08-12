import { DisclosureList1 } from "./DisclosureList1";

/**
 * OperatingCarrierInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface OperatingCarrierInfo4 {
    /** AirlineDesigCodeType|xs:string */
    CarrierDesigCode?: string;
    /** NameType|xs:token */
    CarrierName?: string;
    /** FlightNumberTextType|xs:string|pattern */
    OperatingCarrierFlightNumberText?: string;
    /** RBD_CodeType|xs:string */
    RBD_Code?: string;
    /** OperationalSuffixTextType|xs:string|length */
    OperationalSuffixText?: string;
    /** Disclosure */
    Disclosure?: DisclosureList1;
}
