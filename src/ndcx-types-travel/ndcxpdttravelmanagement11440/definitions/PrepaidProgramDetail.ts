import { Certificate } from "./Certificate";
import { Holder } from "./Holder";

/**
 * PrepaidProgramDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface PrepaidProgramDetail {
    /** AirlineDesigSimpleType|xsd:string|minLength,maxLength */
    AirlineID?: string;
    /** Certificate[] */
    Certificate?: Array<Certificate>;
    /** ProperNameSimpleType|xsd:string|maxLength */
    ProgramName?: string;
    /** CodesetValueSimpleType|xsd:string|minLength,maxLength */
    ProgramCode?: string;
    /** Holder */
    Holder?: Holder;
}
