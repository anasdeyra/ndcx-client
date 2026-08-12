import { FormOfPaymentDetails } from "./FormOfPaymentDetails";
import { PassengerFeeReference } from "./PassengerFeeReference";

/**
 * formOfPaymentByPassenger
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface FormOfPaymentByPassenger {
    /** formOfPaymentDetails */
    formOfPaymentDetails?: FormOfPaymentDetails;
    /** passengerFeeReference */
    passengerFeeReference?: PassengerFeeReference;
}
