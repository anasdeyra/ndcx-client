import { BagRule1 } from "./BagRule1";

/**
 * BaggageDeterminingCarrier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface BaggageDeterminingCarrier1 {
    /** AirlineDesigSimpleType|xs:string|minLength,maxLength */
    AirlineID?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** BagRule */
    BagRule?: BagRule1;
    /** IATA_CodeType|xs:string|pattern */
    BDC_AnalysisResult?: string;
}
