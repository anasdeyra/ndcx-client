import { FormOfPayment3 } from "./FormOfPayment3";

/**
 * payment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Payment {
    /** formOfPayment[] */
    formOfPayment?: Array<FormOfPayment3>;
}
