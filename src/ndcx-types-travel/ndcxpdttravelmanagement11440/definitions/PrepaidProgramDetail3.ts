import { Certificate3 } from "./Certificate3";
import { Holder3 } from "./Holder3";

/**
 * PrepaidProgramDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface PrepaidProgramDetail3 {
    /** AirlineDesigSimpleType|xs:string|minLength,maxLength */
    AirlineID?: string;
    /** Certificate[] */
    Certificate?: Array<Certificate3>;
    /** ProperNameSimpleType|xs:string|maxLength */
    ProgramName?: string;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    ProgramCode?: string;
    /** Holder */
    Holder?: Holder3;
}
