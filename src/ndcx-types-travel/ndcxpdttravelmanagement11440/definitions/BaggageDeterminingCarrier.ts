import { BagRule } from "./BagRule";

/**
 * BaggageDeterminingCarrier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface BaggageDeterminingCarrier {
    /** AirlineDesigSimpleType|xsd:string|minLength,maxLength */
    AirlineID?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    Name?: string;
    /** BagRule */
    BagRule?: BagRule;
    /** IATA_CodeType|xsd:string|pattern */
    BDC_AnalysisResult?: string;
}
