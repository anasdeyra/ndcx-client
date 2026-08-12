import { FeeAmount } from "./FeeAmount";
import { Taxes3 } from "./Taxes3";
import { PaymentForm } from "./PaymentForm";
import { FareComponent1 } from "./FareComponent1";

/**
 * Fee
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Fee5 {
    /** IATA_CodeType|xs:string|pattern */
    Type?: string;
    /** FeeAmount[] */
    FeeAmount?: Array<FeeAmount>;
    /** Taxes */
    Taxes?: Taxes3;
    /** PaymentForm */
    PaymentForm?: PaymentForm;
    /** FareComponent */
    FareComponent?: FareComponent1;
    /** AirlineDesigSimpleType|xs:string|minLength,maxLength */
    AirlineID?: string;
    /** xs:string|minLength,maxLength */
    FareClassCode?: string;
    /** xs:string|pattern */
    ReportingCode?: string;
}
