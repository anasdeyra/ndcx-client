import { FlightProposal } from "./FlightProposal";

/**
 * propFlightGrDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface PropFlightGrDetail {
    /** flightProposal[] */
    flightProposal?: Array<FlightProposal>;
    /** AlphaNumericString_Length0To3|xs:string|minLength,maxLength */
    flightCharacteristic?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    majCabin?: string;
}
