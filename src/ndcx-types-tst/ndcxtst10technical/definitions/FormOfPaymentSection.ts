import { FormOfPayment1 } from "./FormOfPayment1";

/**
 * formOfPaymentSection
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FormOfPaymentSection {
    /** formOfPayment */
    formOfPayment?: FormOfPayment1;
    /** otherFormOfPayment[] */
    otherFormOfPayment?: Array<FormOfPayment1>;
}
