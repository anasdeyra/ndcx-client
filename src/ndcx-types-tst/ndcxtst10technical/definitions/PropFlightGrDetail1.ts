import { FlightProposal1 } from "./FlightProposal1";
import { ApplicationErrorDetail } from "./ApplicationErrorDetail";

/**
 * propFlightGrDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface PropFlightGrDetail1 {
    /** flightProposal[] */
    flightProposal?: Array<FlightProposal1>;
    /** AlphaNumericString_Length0To3|xs:string|minLength,maxLength */
    flightCharacteristic?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    majCabin?: string;
    /** warningCode[] */
    warningCode?: Array<ApplicationErrorDetail>;
    /** AlphaNumericString_Length1To20|xs:string|minLength,maxLength */
    warningFreeText?: string;
}
