import { FormOfPaymentSection } from "./FormOfPaymentSection";
import { FopExtendedData } from "./FopExtendedData";

/** insuranceFopSection */
export interface InsuranceFopSection {
    /** formOfPaymentSection */
    formOfPaymentSection?: FormOfPaymentSection;
    /** fopExtendedData[] */
    fopExtendedData?: Array<FopExtendedData>;
}
