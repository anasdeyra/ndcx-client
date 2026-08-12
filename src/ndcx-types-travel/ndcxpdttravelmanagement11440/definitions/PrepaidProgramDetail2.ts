import { Certificate2 } from "./Certificate2";
import { Holder2 } from "./Holder2";

/**
 * PrepaidProgramDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface PrepaidProgramDetail2 {
    /** AirlineDesigSimpleType|xs:string|minLength,maxLength */
    AirlineID?: string;
    /** Certificate[] */
    Certificate?: Array<Certificate2>;
    /** ProperNameSimpleType|xs:string|maxLength */
    ProgramName?: string;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    ProgramCode?: string;
    /** Holder */
    Holder?: Holder2;
}
