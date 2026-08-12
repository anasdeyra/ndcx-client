import { FlightProposal2 } from "./FlightProposal2";

/**
 * element
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface Element1 {
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    number?: string;
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    recoRef?: string;
    /** flightProposal[] */
    flightProposal?: Array<FlightProposal2>;
}
