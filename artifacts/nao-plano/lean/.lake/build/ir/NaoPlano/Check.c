// Lean compiler output
// Module: NaoPlano.Check
// Imports: public import Init public meta import Init public import Init.Data.List.Nat.Range
#include <lean/lean.h>
#if defined(__clang__)
#pragma clang diagnostic ignored "-Wunused-parameter"
#pragma clang diagnostic ignored "-Wunused-label"
#elif defined(__GNUC__) && !defined(__CLANG__)
#pragma GCC diagnostic ignored "-Wunused-parameter"
#pragma GCC diagnostic ignored "-Wunused-label"
#pragma GCC diagnostic ignored "-Wunused-but-set-variable"
#endif
#ifdef __cplusplus
extern "C" {
#endif
lean_object* lean_obj_tag_nat(lean_object*);
uint8_t lean_nat_dec_eq(lean_object*, lean_object*);
lean_object* lean_nat_sub(lean_object*, lean_object*);
lean_object* lean_nat_pow(lean_object*, lean_object*);
lean_object* lean_nat_mul(lean_object*, lean_object*);
uint8_t lean_nat_dec_lt(lean_object*, lean_object*);
lean_object* l_List_range(lean_object*);
lean_object* lean_nat_mod(lean_object*, lean_object*);
lean_object* l_Repr_addAppParen(lean_object*, lean_object*);
uint8_t lean_nat_dec_le(lean_object*, lean_object*);
lean_object* lean_nat_to_int(lean_object*);
uint8_t lean_nat_dec_le(lean_object*, lean_object*);
lean_object* l_Nat_cast___at___00Dyadic_toRat_spec__0(lean_object*);
lean_object* l_Rat_mul(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_primeDerivative(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_primeDerivative___boxed(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_ctorIdx___impl(uint8_t);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_ctorIdx___impl___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_ctorElim___redArg(lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_ctorElim___redArg___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_ctorElim(lean_object*, lean_object*, uint8_t, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_ctorElim___boxed(lean_object*, lean_object*, lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_absent_elim___redArg(lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_absent_elim___redArg___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_absent_elim(lean_object*, uint8_t, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_absent_elim___boxed(lean_object*, lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_simple_elim___redArg(lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_simple_elim___redArg___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_simple_elim(lean_object*, uint8_t, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_simple_elim___boxed(lean_object*, lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_doubled_elim___redArg(lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_doubled_elim___redArg___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_doubled_elim(lean_object*, uint8_t, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_doubled_elim___boxed(lean_object*, lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_orderThree_elim___redArg(lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_orderThree_elim___redArg___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_orderThree_elim(lean_object*, uint8_t, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_orderThree_elim___boxed(lean_object*, lean_object*, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_fourOrMore_elim___redArg(lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_fourOrMore_elim___redArg___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_fourOrMore_elim(lean_object*, uint8_t, lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_fourOrMore_elim___boxed(lean_object*, lean_object*, lean_object*, lean_object*);
LEAN_EXPORT uint8_t lp_nao__plano_OrderClass_ofNat(lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_ofNat___boxed(lean_object*);
LEAN_EXPORT uint8_t lp_nao__plano_instDecidableEqOrderClass(uint8_t, uint8_t);
LEAN_EXPORT lean_object* lp_nao__plano_instDecidableEqOrderClass___boxed(lean_object*, lean_object*);
static const lean_string_object lp_nao__plano_instReprOrderClass_repr___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 18, .m_capacity = 18, .m_length = 17, .m_data = "OrderClass.absent"};
static const lean_object* lp_nao__plano_instReprOrderClass_repr___closed__0 = (const lean_object*)&lp_nao__plano_instReprOrderClass_repr___closed__0_value;
static const lean_ctor_object lp_nao__plano_instReprOrderClass_repr___closed__1_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_nao__plano_instReprOrderClass_repr___closed__0_value)}};
static const lean_object* lp_nao__plano_instReprOrderClass_repr___closed__1 = (const lean_object*)&lp_nao__plano_instReprOrderClass_repr___closed__1_value;
static const lean_string_object lp_nao__plano_instReprOrderClass_repr___closed__2_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 18, .m_capacity = 18, .m_length = 17, .m_data = "OrderClass.simple"};
static const lean_object* lp_nao__plano_instReprOrderClass_repr___closed__2 = (const lean_object*)&lp_nao__plano_instReprOrderClass_repr___closed__2_value;
static const lean_ctor_object lp_nao__plano_instReprOrderClass_repr___closed__3_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_nao__plano_instReprOrderClass_repr___closed__2_value)}};
static const lean_object* lp_nao__plano_instReprOrderClass_repr___closed__3 = (const lean_object*)&lp_nao__plano_instReprOrderClass_repr___closed__3_value;
static const lean_string_object lp_nao__plano_instReprOrderClass_repr___closed__4_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 19, .m_capacity = 19, .m_length = 18, .m_data = "OrderClass.doubled"};
static const lean_object* lp_nao__plano_instReprOrderClass_repr___closed__4 = (const lean_object*)&lp_nao__plano_instReprOrderClass_repr___closed__4_value;
static const lean_ctor_object lp_nao__plano_instReprOrderClass_repr___closed__5_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_nao__plano_instReprOrderClass_repr___closed__4_value)}};
static const lean_object* lp_nao__plano_instReprOrderClass_repr___closed__5 = (const lean_object*)&lp_nao__plano_instReprOrderClass_repr___closed__5_value;
static const lean_string_object lp_nao__plano_instReprOrderClass_repr___closed__6_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 22, .m_capacity = 22, .m_length = 21, .m_data = "OrderClass.orderThree"};
static const lean_object* lp_nao__plano_instReprOrderClass_repr___closed__6 = (const lean_object*)&lp_nao__plano_instReprOrderClass_repr___closed__6_value;
static const lean_ctor_object lp_nao__plano_instReprOrderClass_repr___closed__7_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_nao__plano_instReprOrderClass_repr___closed__6_value)}};
static const lean_object* lp_nao__plano_instReprOrderClass_repr___closed__7 = (const lean_object*)&lp_nao__plano_instReprOrderClass_repr___closed__7_value;
static const lean_string_object lp_nao__plano_instReprOrderClass_repr___closed__8_value = {.m_header = {.m_rc = 0, .m_cs_sz = 0, .m_other = 0, .m_tag = 249}, .m_size = 22, .m_capacity = 22, .m_length = 21, .m_data = "OrderClass.fourOrMore"};
static const lean_object* lp_nao__plano_instReprOrderClass_repr___closed__8 = (const lean_object*)&lp_nao__plano_instReprOrderClass_repr___closed__8_value;
static const lean_ctor_object lp_nao__plano_instReprOrderClass_repr___closed__9_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_ctor_object) + sizeof(void*)*1 + 0, .m_other = 1, .m_tag = 3}, .m_objs = {((lean_object*)&lp_nao__plano_instReprOrderClass_repr___closed__8_value)}};
static const lean_object* lp_nao__plano_instReprOrderClass_repr___closed__9 = (const lean_object*)&lp_nao__plano_instReprOrderClass_repr___closed__9_value;
static lean_once_cell_t lp_nao__plano_instReprOrderClass_repr___closed__10_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_nao__plano_instReprOrderClass_repr___closed__10;
static lean_once_cell_t lp_nao__plano_instReprOrderClass_repr___closed__11_once = LEAN_ONCE_CELL_INITIALIZER;
static lean_object* lp_nao__plano_instReprOrderClass_repr___closed__11;
LEAN_EXPORT lean_object* lp_nao__plano_instReprOrderClass_repr(uint8_t, lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_instReprOrderClass_repr___boxed(lean_object*, lean_object*);
static const lean_closure_object lp_nao__plano_instReprOrderClass___closed__0_value = {.m_header = {.m_rc = 0, .m_cs_sz = sizeof(lean_closure_object) + sizeof(void*)*0, .m_other = 0, .m_tag = 245}, .m_fun = (void*)lp_nao__plano_instReprOrderClass_repr___boxed, .m_arity = 2, .m_num_fixed = 0, .m_objs = {} };
static const lean_object* lp_nao__plano_instReprOrderClass___closed__0 = (const lean_object*)&lp_nao__plano_instReprOrderClass___closed__0_value;
LEAN_EXPORT const lean_object* lp_nao__plano_instReprOrderClass = (const lean_object*)&lp_nao__plano_instReprOrderClass___closed__0_value;
LEAN_EXPORT uint8_t lp_nao__plano_orderClass(lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_orderClass___boxed(lean_object*);
LEAN_EXPORT uint8_t lp_nao__plano_List_all___at___00primeB_spec__0(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_List_all___at___00primeB_spec__0___boxed(lean_object*, lean_object*);
LEAN_EXPORT uint8_t lp_nao__plano_primeB(lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_primeB___boxed(lean_object*);
LEAN_EXPORT uint8_t lp_nao__plano_instDecidablePrime(lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_instDecidablePrime___boxed(lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_pairedFrequency(lean_object*, lean_object*);
LEAN_EXPORT lean_object* lp_nao__plano_primeDerivative(lean_object* v_p_1_, lean_object* v_m_2_){
_start:
{
lean_object* v___x_3_; uint8_t v___x_4_; 
v___x_3_ = lean_unsigned_to_nat(0u);
v___x_4_ = lean_nat_dec_eq(v_m_2_, v___x_3_);
if (v___x_4_ == 0)
{
lean_object* v___x_5_; lean_object* v___x_6_; lean_object* v___x_7_; lean_object* v___x_8_; 
v___x_5_ = lean_unsigned_to_nat(1u);
v___x_6_ = lean_nat_sub(v_m_2_, v___x_5_);
v___x_7_ = lean_nat_pow(v_p_1_, v___x_6_);
lean_dec(v___x_6_);
v___x_8_ = lean_nat_mul(v_m_2_, v___x_7_);
lean_dec(v___x_7_);
return v___x_8_;
}
else
{
return v___x_3_;
}
}
}
LEAN_EXPORT lean_object* lp_nao__plano_primeDerivative___boxed(lean_object* v_p_9_, lean_object* v_m_10_){
_start:
{
lean_object* v_res_11_; 
v_res_11_ = lp_nao__plano_primeDerivative(v_p_9_, v_m_10_);
lean_dec(v_m_10_);
lean_dec(v_p_9_);
return v_res_11_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_ctorIdx___impl(uint8_t v_x_12_){
_start:
{
lean_object* v___x_13_; lean_object* v___x_14_; 
v___x_13_ = lean_box(v_x_12_);
v___x_14_ = lean_obj_tag_nat(v___x_13_);
lean_dec(v___x_13_);
return v___x_14_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_ctorIdx___impl___boxed(lean_object* v_x_15_){
_start:
{
uint8_t v_x_4__boxed_16_; lean_object* v_res_17_; 
v_x_4__boxed_16_ = lean_unbox(v_x_15_);
v_res_17_ = lp_nao__plano_OrderClass_ctorIdx___impl(v_x_4__boxed_16_);
return v_res_17_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_ctorElim___redArg(lean_object* v_k_18_){
_start:
{
lean_inc(v_k_18_);
return v_k_18_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_ctorElim___redArg___boxed(lean_object* v_k_19_){
_start:
{
lean_object* v_res_20_; 
v_res_20_ = lp_nao__plano_OrderClass_ctorElim___redArg(v_k_19_);
lean_dec(v_k_19_);
return v_res_20_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_ctorElim(lean_object* v_motive_21_, lean_object* v_ctorIdx_22_, uint8_t v_t_23_, lean_object* v_h_24_, lean_object* v_k_25_){
_start:
{
lean_inc(v_k_25_);
return v_k_25_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_ctorElim___boxed(lean_object* v_motive_26_, lean_object* v_ctorIdx_27_, lean_object* v_t_28_, lean_object* v_h_29_, lean_object* v_k_30_){
_start:
{
uint8_t v_t_boxed_31_; lean_object* v_res_32_; 
v_t_boxed_31_ = lean_unbox(v_t_28_);
v_res_32_ = lp_nao__plano_OrderClass_ctorElim(v_motive_26_, v_ctorIdx_27_, v_t_boxed_31_, v_h_29_, v_k_30_);
lean_dec(v_k_30_);
lean_dec(v_ctorIdx_27_);
return v_res_32_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_absent_elim___redArg(lean_object* v_absent_33_){
_start:
{
lean_inc(v_absent_33_);
return v_absent_33_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_absent_elim___redArg___boxed(lean_object* v_absent_34_){
_start:
{
lean_object* v_res_35_; 
v_res_35_ = lp_nao__plano_OrderClass_absent_elim___redArg(v_absent_34_);
lean_dec(v_absent_34_);
return v_res_35_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_absent_elim(lean_object* v_motive_36_, uint8_t v_t_37_, lean_object* v_h_38_, lean_object* v_absent_39_){
_start:
{
lean_inc(v_absent_39_);
return v_absent_39_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_absent_elim___boxed(lean_object* v_motive_40_, lean_object* v_t_41_, lean_object* v_h_42_, lean_object* v_absent_43_){
_start:
{
uint8_t v_t_boxed_44_; lean_object* v_res_45_; 
v_t_boxed_44_ = lean_unbox(v_t_41_);
v_res_45_ = lp_nao__plano_OrderClass_absent_elim(v_motive_40_, v_t_boxed_44_, v_h_42_, v_absent_43_);
lean_dec(v_absent_43_);
return v_res_45_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_simple_elim___redArg(lean_object* v_simple_46_){
_start:
{
lean_inc(v_simple_46_);
return v_simple_46_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_simple_elim___redArg___boxed(lean_object* v_simple_47_){
_start:
{
lean_object* v_res_48_; 
v_res_48_ = lp_nao__plano_OrderClass_simple_elim___redArg(v_simple_47_);
lean_dec(v_simple_47_);
return v_res_48_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_simple_elim(lean_object* v_motive_49_, uint8_t v_t_50_, lean_object* v_h_51_, lean_object* v_simple_52_){
_start:
{
lean_inc(v_simple_52_);
return v_simple_52_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_simple_elim___boxed(lean_object* v_motive_53_, lean_object* v_t_54_, lean_object* v_h_55_, lean_object* v_simple_56_){
_start:
{
uint8_t v_t_boxed_57_; lean_object* v_res_58_; 
v_t_boxed_57_ = lean_unbox(v_t_54_);
v_res_58_ = lp_nao__plano_OrderClass_simple_elim(v_motive_53_, v_t_boxed_57_, v_h_55_, v_simple_56_);
lean_dec(v_simple_56_);
return v_res_58_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_doubled_elim___redArg(lean_object* v_doubled_59_){
_start:
{
lean_inc(v_doubled_59_);
return v_doubled_59_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_doubled_elim___redArg___boxed(lean_object* v_doubled_60_){
_start:
{
lean_object* v_res_61_; 
v_res_61_ = lp_nao__plano_OrderClass_doubled_elim___redArg(v_doubled_60_);
lean_dec(v_doubled_60_);
return v_res_61_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_doubled_elim(lean_object* v_motive_62_, uint8_t v_t_63_, lean_object* v_h_64_, lean_object* v_doubled_65_){
_start:
{
lean_inc(v_doubled_65_);
return v_doubled_65_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_doubled_elim___boxed(lean_object* v_motive_66_, lean_object* v_t_67_, lean_object* v_h_68_, lean_object* v_doubled_69_){
_start:
{
uint8_t v_t_boxed_70_; lean_object* v_res_71_; 
v_t_boxed_70_ = lean_unbox(v_t_67_);
v_res_71_ = lp_nao__plano_OrderClass_doubled_elim(v_motive_66_, v_t_boxed_70_, v_h_68_, v_doubled_69_);
lean_dec(v_doubled_69_);
return v_res_71_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_orderThree_elim___redArg(lean_object* v_orderThree_72_){
_start:
{
lean_inc(v_orderThree_72_);
return v_orderThree_72_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_orderThree_elim___redArg___boxed(lean_object* v_orderThree_73_){
_start:
{
lean_object* v_res_74_; 
v_res_74_ = lp_nao__plano_OrderClass_orderThree_elim___redArg(v_orderThree_73_);
lean_dec(v_orderThree_73_);
return v_res_74_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_orderThree_elim(lean_object* v_motive_75_, uint8_t v_t_76_, lean_object* v_h_77_, lean_object* v_orderThree_78_){
_start:
{
lean_inc(v_orderThree_78_);
return v_orderThree_78_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_orderThree_elim___boxed(lean_object* v_motive_79_, lean_object* v_t_80_, lean_object* v_h_81_, lean_object* v_orderThree_82_){
_start:
{
uint8_t v_t_boxed_83_; lean_object* v_res_84_; 
v_t_boxed_83_ = lean_unbox(v_t_80_);
v_res_84_ = lp_nao__plano_OrderClass_orderThree_elim(v_motive_79_, v_t_boxed_83_, v_h_81_, v_orderThree_82_);
lean_dec(v_orderThree_82_);
return v_res_84_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_fourOrMore_elim___redArg(lean_object* v_fourOrMore_85_){
_start:
{
lean_inc(v_fourOrMore_85_);
return v_fourOrMore_85_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_fourOrMore_elim___redArg___boxed(lean_object* v_fourOrMore_86_){
_start:
{
lean_object* v_res_87_; 
v_res_87_ = lp_nao__plano_OrderClass_fourOrMore_elim___redArg(v_fourOrMore_86_);
lean_dec(v_fourOrMore_86_);
return v_res_87_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_fourOrMore_elim(lean_object* v_motive_88_, uint8_t v_t_89_, lean_object* v_h_90_, lean_object* v_fourOrMore_91_){
_start:
{
lean_inc(v_fourOrMore_91_);
return v_fourOrMore_91_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_fourOrMore_elim___boxed(lean_object* v_motive_92_, lean_object* v_t_93_, lean_object* v_h_94_, lean_object* v_fourOrMore_95_){
_start:
{
uint8_t v_t_boxed_96_; lean_object* v_res_97_; 
v_t_boxed_96_ = lean_unbox(v_t_93_);
v_res_97_ = lp_nao__plano_OrderClass_fourOrMore_elim(v_motive_92_, v_t_boxed_96_, v_h_94_, v_fourOrMore_95_);
lean_dec(v_fourOrMore_95_);
return v_res_97_;
}
}
LEAN_EXPORT uint8_t lp_nao__plano_OrderClass_ofNat(lean_object* v_n_98_){
_start:
{
lean_object* v___x_99_; uint8_t v___x_100_; 
v___x_99_ = lean_unsigned_to_nat(1u);
v___x_100_ = lean_nat_dec_le(v_n_98_, v___x_99_);
if (v___x_100_ == 0)
{
lean_object* v___x_101_; uint8_t v___x_102_; 
v___x_101_ = lean_unsigned_to_nat(2u);
v___x_102_ = lean_nat_dec_le(v_n_98_, v___x_101_);
if (v___x_102_ == 0)
{
lean_object* v___x_103_; uint8_t v___x_104_; 
v___x_103_ = lean_unsigned_to_nat(3u);
v___x_104_ = lean_nat_dec_le(v_n_98_, v___x_103_);
if (v___x_104_ == 0)
{
uint8_t v___x_105_; 
v___x_105_ = 4;
return v___x_105_;
}
else
{
uint8_t v___x_106_; 
v___x_106_ = 3;
return v___x_106_;
}
}
else
{
uint8_t v___x_107_; 
v___x_107_ = 2;
return v___x_107_;
}
}
else
{
lean_object* v___x_108_; uint8_t v___x_109_; 
v___x_108_ = lean_unsigned_to_nat(0u);
v___x_109_ = lean_nat_dec_le(v_n_98_, v___x_108_);
if (v___x_109_ == 0)
{
uint8_t v___x_110_; 
v___x_110_ = 1;
return v___x_110_;
}
else
{
uint8_t v___x_111_; 
v___x_111_ = 0;
return v___x_111_;
}
}
}
}
LEAN_EXPORT lean_object* lp_nao__plano_OrderClass_ofNat___boxed(lean_object* v_n_112_){
_start:
{
uint8_t v_res_113_; lean_object* v_r_114_; 
v_res_113_ = lp_nao__plano_OrderClass_ofNat(v_n_112_);
lean_dec(v_n_112_);
v_r_114_ = lean_box(v_res_113_);
return v_r_114_;
}
}
LEAN_EXPORT uint8_t lp_nao__plano_instDecidableEqOrderClass(uint8_t v_x_115_, uint8_t v_y_116_){
_start:
{
lean_object* v___x_117_; lean_object* v___x_118_; lean_object* v___x_119_; lean_object* v___x_120_; uint8_t v___x_121_; 
v___x_117_ = lean_box(v_x_115_);
v___x_118_ = lean_obj_tag_nat(v___x_117_);
lean_dec(v___x_117_);
v___x_119_ = lean_box(v_y_116_);
v___x_120_ = lean_obj_tag_nat(v___x_119_);
lean_dec(v___x_119_);
v___x_121_ = lean_nat_dec_eq(v___x_118_, v___x_120_);
return v___x_121_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_instDecidableEqOrderClass___boxed(lean_object* v_x_122_, lean_object* v_y_123_){
_start:
{
uint8_t v_x_23__boxed_124_; uint8_t v_y_24__boxed_125_; uint8_t v_res_126_; lean_object* v_r_127_; 
v_x_23__boxed_124_ = lean_unbox(v_x_122_);
v_y_24__boxed_125_ = lean_unbox(v_y_123_);
v_res_126_ = lp_nao__plano_instDecidableEqOrderClass(v_x_23__boxed_124_, v_y_24__boxed_125_);
v_r_127_ = lean_box(v_res_126_);
return v_r_127_;
}
}
static lean_object* _init_lp_nao__plano_instReprOrderClass_repr___closed__10(void){
_start:
{
lean_object* v___x_143_; lean_object* v___x_144_; 
v___x_143_ = lean_unsigned_to_nat(2u);
v___x_144_ = lean_nat_to_int(v___x_143_);
return v___x_144_;
}
}
static lean_object* _init_lp_nao__plano_instReprOrderClass_repr___closed__11(void){
_start:
{
lean_object* v___x_145_; lean_object* v___x_146_; 
v___x_145_ = lean_unsigned_to_nat(1u);
v___x_146_ = lean_nat_to_int(v___x_145_);
return v___x_146_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_instReprOrderClass_repr(uint8_t v_x_147_, lean_object* v_prec_148_){
_start:
{
lean_object* v___y_150_; lean_object* v___y_157_; lean_object* v___y_164_; lean_object* v___y_171_; lean_object* v___y_178_; 
switch(v_x_147_)
{
case 0:
{
lean_object* v___x_184_; uint8_t v___x_185_; 
v___x_184_ = lean_unsigned_to_nat(1024u);
v___x_185_ = lean_nat_dec_le(v___x_184_, v_prec_148_);
if (v___x_185_ == 0)
{
lean_object* v___x_186_; 
v___x_186_ = lean_obj_once(&lp_nao__plano_instReprOrderClass_repr___closed__10, &lp_nao__plano_instReprOrderClass_repr___closed__10_once, _init_lp_nao__plano_instReprOrderClass_repr___closed__10);
v___y_150_ = v___x_186_;
goto v___jp_149_;
}
else
{
lean_object* v___x_187_; 
v___x_187_ = lean_obj_once(&lp_nao__plano_instReprOrderClass_repr___closed__11, &lp_nao__plano_instReprOrderClass_repr___closed__11_once, _init_lp_nao__plano_instReprOrderClass_repr___closed__11);
v___y_150_ = v___x_187_;
goto v___jp_149_;
}
}
case 1:
{
lean_object* v___x_188_; uint8_t v___x_189_; 
v___x_188_ = lean_unsigned_to_nat(1024u);
v___x_189_ = lean_nat_dec_le(v___x_188_, v_prec_148_);
if (v___x_189_ == 0)
{
lean_object* v___x_190_; 
v___x_190_ = lean_obj_once(&lp_nao__plano_instReprOrderClass_repr___closed__10, &lp_nao__plano_instReprOrderClass_repr___closed__10_once, _init_lp_nao__plano_instReprOrderClass_repr___closed__10);
v___y_157_ = v___x_190_;
goto v___jp_156_;
}
else
{
lean_object* v___x_191_; 
v___x_191_ = lean_obj_once(&lp_nao__plano_instReprOrderClass_repr___closed__11, &lp_nao__plano_instReprOrderClass_repr___closed__11_once, _init_lp_nao__plano_instReprOrderClass_repr___closed__11);
v___y_157_ = v___x_191_;
goto v___jp_156_;
}
}
case 2:
{
lean_object* v___x_192_; uint8_t v___x_193_; 
v___x_192_ = lean_unsigned_to_nat(1024u);
v___x_193_ = lean_nat_dec_le(v___x_192_, v_prec_148_);
if (v___x_193_ == 0)
{
lean_object* v___x_194_; 
v___x_194_ = lean_obj_once(&lp_nao__plano_instReprOrderClass_repr___closed__10, &lp_nao__plano_instReprOrderClass_repr___closed__10_once, _init_lp_nao__plano_instReprOrderClass_repr___closed__10);
v___y_164_ = v___x_194_;
goto v___jp_163_;
}
else
{
lean_object* v___x_195_; 
v___x_195_ = lean_obj_once(&lp_nao__plano_instReprOrderClass_repr___closed__11, &lp_nao__plano_instReprOrderClass_repr___closed__11_once, _init_lp_nao__plano_instReprOrderClass_repr___closed__11);
v___y_164_ = v___x_195_;
goto v___jp_163_;
}
}
case 3:
{
lean_object* v___x_196_; uint8_t v___x_197_; 
v___x_196_ = lean_unsigned_to_nat(1024u);
v___x_197_ = lean_nat_dec_le(v___x_196_, v_prec_148_);
if (v___x_197_ == 0)
{
lean_object* v___x_198_; 
v___x_198_ = lean_obj_once(&lp_nao__plano_instReprOrderClass_repr___closed__10, &lp_nao__plano_instReprOrderClass_repr___closed__10_once, _init_lp_nao__plano_instReprOrderClass_repr___closed__10);
v___y_171_ = v___x_198_;
goto v___jp_170_;
}
else
{
lean_object* v___x_199_; 
v___x_199_ = lean_obj_once(&lp_nao__plano_instReprOrderClass_repr___closed__11, &lp_nao__plano_instReprOrderClass_repr___closed__11_once, _init_lp_nao__plano_instReprOrderClass_repr___closed__11);
v___y_171_ = v___x_199_;
goto v___jp_170_;
}
}
default: 
{
lean_object* v___x_200_; uint8_t v___x_201_; 
v___x_200_ = lean_unsigned_to_nat(1024u);
v___x_201_ = lean_nat_dec_le(v___x_200_, v_prec_148_);
if (v___x_201_ == 0)
{
lean_object* v___x_202_; 
v___x_202_ = lean_obj_once(&lp_nao__plano_instReprOrderClass_repr___closed__10, &lp_nao__plano_instReprOrderClass_repr___closed__10_once, _init_lp_nao__plano_instReprOrderClass_repr___closed__10);
v___y_178_ = v___x_202_;
goto v___jp_177_;
}
else
{
lean_object* v___x_203_; 
v___x_203_ = lean_obj_once(&lp_nao__plano_instReprOrderClass_repr___closed__11, &lp_nao__plano_instReprOrderClass_repr___closed__11_once, _init_lp_nao__plano_instReprOrderClass_repr___closed__11);
v___y_178_ = v___x_203_;
goto v___jp_177_;
}
}
}
v___jp_149_:
{
lean_object* v___x_151_; lean_object* v___x_152_; uint8_t v___x_153_; lean_object* v___x_154_; lean_object* v___x_155_; 
v___x_151_ = ((lean_object*)(lp_nao__plano_instReprOrderClass_repr___closed__1));
lean_inc(v___y_150_);
v___x_152_ = lean_alloc_ctor(4, 2, 0);
lean_ctor_set(v___x_152_, 0, v___y_150_);
lean_ctor_set(v___x_152_, 1, v___x_151_);
v___x_153_ = 0;
v___x_154_ = lean_alloc_ctor(6, 1, 1);
lean_ctor_set(v___x_154_, 0, v___x_152_);
lean_ctor_set_uint8(v___x_154_, sizeof(void*)*1, v___x_153_);
v___x_155_ = l_Repr_addAppParen(v___x_154_, v_prec_148_);
return v___x_155_;
}
v___jp_156_:
{
lean_object* v___x_158_; lean_object* v___x_159_; uint8_t v___x_160_; lean_object* v___x_161_; lean_object* v___x_162_; 
v___x_158_ = ((lean_object*)(lp_nao__plano_instReprOrderClass_repr___closed__3));
lean_inc(v___y_157_);
v___x_159_ = lean_alloc_ctor(4, 2, 0);
lean_ctor_set(v___x_159_, 0, v___y_157_);
lean_ctor_set(v___x_159_, 1, v___x_158_);
v___x_160_ = 0;
v___x_161_ = lean_alloc_ctor(6, 1, 1);
lean_ctor_set(v___x_161_, 0, v___x_159_);
lean_ctor_set_uint8(v___x_161_, sizeof(void*)*1, v___x_160_);
v___x_162_ = l_Repr_addAppParen(v___x_161_, v_prec_148_);
return v___x_162_;
}
v___jp_163_:
{
lean_object* v___x_165_; lean_object* v___x_166_; uint8_t v___x_167_; lean_object* v___x_168_; lean_object* v___x_169_; 
v___x_165_ = ((lean_object*)(lp_nao__plano_instReprOrderClass_repr___closed__5));
lean_inc(v___y_164_);
v___x_166_ = lean_alloc_ctor(4, 2, 0);
lean_ctor_set(v___x_166_, 0, v___y_164_);
lean_ctor_set(v___x_166_, 1, v___x_165_);
v___x_167_ = 0;
v___x_168_ = lean_alloc_ctor(6, 1, 1);
lean_ctor_set(v___x_168_, 0, v___x_166_);
lean_ctor_set_uint8(v___x_168_, sizeof(void*)*1, v___x_167_);
v___x_169_ = l_Repr_addAppParen(v___x_168_, v_prec_148_);
return v___x_169_;
}
v___jp_170_:
{
lean_object* v___x_172_; lean_object* v___x_173_; uint8_t v___x_174_; lean_object* v___x_175_; lean_object* v___x_176_; 
v___x_172_ = ((lean_object*)(lp_nao__plano_instReprOrderClass_repr___closed__7));
lean_inc(v___y_171_);
v___x_173_ = lean_alloc_ctor(4, 2, 0);
lean_ctor_set(v___x_173_, 0, v___y_171_);
lean_ctor_set(v___x_173_, 1, v___x_172_);
v___x_174_ = 0;
v___x_175_ = lean_alloc_ctor(6, 1, 1);
lean_ctor_set(v___x_175_, 0, v___x_173_);
lean_ctor_set_uint8(v___x_175_, sizeof(void*)*1, v___x_174_);
v___x_176_ = l_Repr_addAppParen(v___x_175_, v_prec_148_);
return v___x_176_;
}
v___jp_177_:
{
lean_object* v___x_179_; lean_object* v___x_180_; uint8_t v___x_181_; lean_object* v___x_182_; lean_object* v___x_183_; 
v___x_179_ = ((lean_object*)(lp_nao__plano_instReprOrderClass_repr___closed__9));
lean_inc(v___y_178_);
v___x_180_ = lean_alloc_ctor(4, 2, 0);
lean_ctor_set(v___x_180_, 0, v___y_178_);
lean_ctor_set(v___x_180_, 1, v___x_179_);
v___x_181_ = 0;
v___x_182_ = lean_alloc_ctor(6, 1, 1);
lean_ctor_set(v___x_182_, 0, v___x_180_);
lean_ctor_set_uint8(v___x_182_, sizeof(void*)*1, v___x_181_);
v___x_183_ = l_Repr_addAppParen(v___x_182_, v_prec_148_);
return v___x_183_;
}
}
}
LEAN_EXPORT lean_object* lp_nao__plano_instReprOrderClass_repr___boxed(lean_object* v_x_204_, lean_object* v_prec_205_){
_start:
{
uint8_t v_x_279__boxed_206_; lean_object* v_res_207_; 
v_x_279__boxed_206_ = lean_unbox(v_x_204_);
v_res_207_ = lp_nao__plano_instReprOrderClass_repr(v_x_279__boxed_206_, v_prec_205_);
lean_dec(v_prec_205_);
return v_res_207_;
}
}
LEAN_EXPORT uint8_t lp_nao__plano_orderClass(lean_object* v_m_210_){
_start:
{
lean_object* v___x_211_; uint8_t v___x_212_; 
v___x_211_ = lean_unsigned_to_nat(0u);
v___x_212_ = lean_nat_dec_eq(v_m_210_, v___x_211_);
if (v___x_212_ == 0)
{
lean_object* v___x_213_; uint8_t v___x_214_; 
v___x_213_ = lean_unsigned_to_nat(1u);
v___x_214_ = lean_nat_dec_eq(v_m_210_, v___x_213_);
if (v___x_214_ == 0)
{
lean_object* v___x_215_; uint8_t v___x_216_; 
v___x_215_ = lean_unsigned_to_nat(2u);
v___x_216_ = lean_nat_dec_eq(v_m_210_, v___x_215_);
if (v___x_216_ == 0)
{
lean_object* v___x_217_; uint8_t v___x_218_; 
v___x_217_ = lean_unsigned_to_nat(3u);
v___x_218_ = lean_nat_dec_eq(v_m_210_, v___x_217_);
if (v___x_218_ == 0)
{
uint8_t v___x_219_; 
v___x_219_ = 4;
return v___x_219_;
}
else
{
uint8_t v___x_220_; 
v___x_220_ = 3;
return v___x_220_;
}
}
else
{
uint8_t v___x_221_; 
v___x_221_ = 2;
return v___x_221_;
}
}
else
{
uint8_t v___x_222_; 
v___x_222_ = 1;
return v___x_222_;
}
}
else
{
uint8_t v___x_223_; 
v___x_223_ = 0;
return v___x_223_;
}
}
}
LEAN_EXPORT lean_object* lp_nao__plano_orderClass___boxed(lean_object* v_m_224_){
_start:
{
uint8_t v_res_225_; lean_object* v_r_226_; 
v_res_225_ = lp_nao__plano_orderClass(v_m_224_);
lean_dec(v_m_224_);
v_r_226_ = lean_box(v_res_225_);
return v_r_226_;
}
}
LEAN_EXPORT uint8_t lp_nao__plano_List_all___at___00primeB_spec__0(lean_object* v_p_227_, lean_object* v_x_228_){
_start:
{
if (lean_obj_tag(v_x_228_) == 0)
{
uint8_t v___x_229_; 
v___x_229_ = 1;
return v___x_229_;
}
else
{
lean_object* v_head_230_; lean_object* v_tail_231_; lean_object* v___x_232_; uint8_t v___x_233_; lean_object* v___x_236_; uint8_t v___x_237_; 
v_head_230_ = lean_ctor_get(v_x_228_, 0);
v_tail_231_ = lean_ctor_get(v_x_228_, 1);
v___x_232_ = lean_unsigned_to_nat(1u);
v___x_233_ = lean_nat_dec_lt(v___x_232_, v_p_227_);
v___x_236_ = lean_unsigned_to_nat(0u);
v___x_237_ = lean_nat_dec_eq(v_head_230_, v___x_236_);
if (v___x_237_ == 0)
{
uint8_t v___x_238_; 
v___x_238_ = lean_nat_dec_eq(v_head_230_, v___x_232_);
if (v___x_238_ == 0)
{
lean_object* v___x_239_; uint8_t v___x_240_; 
v___x_239_ = lean_nat_mod(v_p_227_, v_head_230_);
v___x_240_ = lean_nat_dec_eq(v___x_239_, v___x_236_);
lean_dec(v___x_239_);
if (v___x_240_ == 0)
{
goto v___jp_234_;
}
else
{
return v___x_238_;
}
}
else
{
goto v___jp_234_;
}
}
else
{
goto v___jp_234_;
}
v___jp_234_:
{
if (v___x_233_ == 0)
{
return v___x_233_;
}
else
{
v_x_228_ = v_tail_231_;
goto _start;
}
}
}
}
}
LEAN_EXPORT lean_object* lp_nao__plano_List_all___at___00primeB_spec__0___boxed(lean_object* v_p_241_, lean_object* v_x_242_){
_start:
{
uint8_t v_res_243_; lean_object* v_r_244_; 
v_res_243_ = lp_nao__plano_List_all___at___00primeB_spec__0(v_p_241_, v_x_242_);
lean_dec(v_x_242_);
lean_dec(v_p_241_);
v_r_244_ = lean_box(v_res_243_);
return v_r_244_;
}
}
LEAN_EXPORT uint8_t lp_nao__plano_primeB(lean_object* v_p_245_){
_start:
{
lean_object* v___x_246_; uint8_t v___x_247_; 
v___x_246_ = lean_unsigned_to_nat(1u);
v___x_247_ = lean_nat_dec_lt(v___x_246_, v_p_245_);
if (v___x_247_ == 0)
{
lean_dec(v_p_245_);
return v___x_247_;
}
else
{
lean_object* v___x_248_; uint8_t v___x_249_; 
lean_inc(v_p_245_);
v___x_248_ = l_List_range(v_p_245_);
v___x_249_ = lp_nao__plano_List_all___at___00primeB_spec__0(v_p_245_, v___x_248_);
lean_dec(v___x_248_);
lean_dec(v_p_245_);
return v___x_249_;
}
}
}
LEAN_EXPORT lean_object* lp_nao__plano_primeB___boxed(lean_object* v_p_250_){
_start:
{
uint8_t v_res_251_; lean_object* v_r_252_; 
v_res_251_ = lp_nao__plano_primeB(v_p_250_);
v_r_252_ = lean_box(v_res_251_);
return v_r_252_;
}
}
LEAN_EXPORT uint8_t lp_nao__plano_instDecidablePrime(lean_object* v_p_253_){
_start:
{
uint8_t v___x_254_; 
v___x_254_ = lp_nao__plano_primeB(v_p_253_);
return v___x_254_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_instDecidablePrime___boxed(lean_object* v_p_255_){
_start:
{
uint8_t v_res_256_; lean_object* v_r_257_; 
v_res_256_ = lp_nao__plano_instDecidablePrime(v_p_255_);
v_r_257_ = lean_box(v_res_256_);
return v_r_257_;
}
}
LEAN_EXPORT lean_object* lp_nao__plano_pairedFrequency(lean_object* v_p_258_, lean_object* v_u_259_){
_start:
{
lean_object* v___x_260_; lean_object* v___x_261_; 
v___x_260_ = l_Nat_cast___at___00Dyadic_toRat_spec__0(v_p_258_);
v___x_261_ = l_Rat_mul(v___x_260_, v_u_259_);
lean_dec_ref(v___x_260_);
return v___x_261_;
}
}
lean_object* initialize_Init(uint8_t builtin);
lean_object* initialize_Init(uint8_t builtin);
lean_object* initialize_Init_Data_List_Nat_Range(uint8_t builtin);
void lean_initialize_runtime_module();
static bool _G_initialized = false;
LEAN_EXPORT lean_object* initialize_nao__plano_NaoPlano_Check(uint8_t builtin) {
lean_object * res;
if (_G_initialized) return lean_io_result_mk_ok(lean_box(0));
_G_initialized = true;
lean_initialize_runtime_module();
res = initialize_Init(builtin);
if (lean_io_result_is_error(res)) return res;
lean_dec_ref(res);
res = initialize_Init(builtin);
if (lean_io_result_is_error(res)) return res;
lean_dec_ref(res);
res = initialize_Init_Data_List_Nat_Range(builtin);
if (lean_io_result_is_error(res)) return res;
lean_dec_ref(res);
return lean_io_result_mk_ok(lean_box(0));
}
#ifdef __cplusplus
}
#endif
