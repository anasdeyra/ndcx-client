import { PayerAuth } from "./PayerAuth";
import { TransactionType } from "./TransactionType";
import { EnrollmentStatus } from "./EnrollmentStatus";
import { Airline } from "./Airline";
import { Reference } from "./Reference";
import { UrLs } from "./UrLs";
import { Details7 } from "./Details7";
import { ProcessingInfos } from "./ProcessingInfos";

/**
 * SecurePaymentAlert
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface SecurePaymentAlert {
    /** PayerAuth */
    PayerAuth?: PayerAuth;
    /** TransactionType */
    TransactionType?: TransactionType;
    /** EnrollmentStatus */
    EnrollmentStatus?: EnrollmentStatus;
    /** Airline */
    Airline?: Airline;
    /** Reference */
    Reference?: Reference;
    /** URLs */
    URLs?: UrLs;
    /** Details */
    Details?: Details7;
    /** ProcessingInfos */
    ProcessingInfos?: ProcessingInfos;
}
