import { PaymentMethod5 } from "./PaymentMethod5";
import { Promotion4 } from "./Promotion4";

/**
 * PaymentInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface PaymentInfo5 {
    /** PaymentMethod */
    PaymentMethod?: PaymentMethod5;
    /** Promotion[] */
    Promotion?: Array<Promotion4>;
}
