import { GroupUsage } from "./GroupUsage";
import { PaymentData } from "./PaymentData";
import { PaymentSupplementaryData } from "./PaymentSupplementaryData";
import { MopInformation } from "./MopInformation";
import { Dummy1 } from "./Dummy1";
import { MopDetailedData } from "./MopDetailedData";

/**
 * paymentModule
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PaymentModule {
    /** groupUsage */
    groupUsage?: GroupUsage;
    /** paymentData */
    paymentData?: PaymentData;
    /** paymentSupplementaryData[] */
    paymentSupplementaryData?: Array<PaymentSupplementaryData>;
    /** mopInformation */
    mopInformation?: MopInformation;
    /** dummy */
    dummy?: Dummy1;
    /** mopDetailedData */
    mopDetailedData?: MopDetailedData;
}
