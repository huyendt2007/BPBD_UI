> Bản chép từ kho BE `btp_bpbd_be/docs/csdl/thiet-ke-csdl-theo-chuc-nang.md` (develop, commit 9e5d134a, 09/11/2026). Tài liệu sinh tự động từ CSDL - muốn cập nhật thì sinh lại ở kho BE rồi chép sang, không sửa tay ở đây.

# Thiết kế cơ sở dữ liệu theo chức năng - BPBĐ & BTNN

Sinh tự động bởi `GenerateDbDocTest` - KHÔNG sửa tay. Sinh lại: `cd api-admin && mvn -o test -Dtest=GenerateDbDocTest -Ddbdoc.generate=true -Dsurefire.failIfNoSpecifiedTests=false`.

Nguồn: catalog PostgreSQL sau khi chạy đủ migration `db/pg/<schema>/` (admin v202611091720, support v202611081745, bpbd v202611031136, btnn v202611091500). Tên chức năng lấy từ dữ liệu mồi `admin.permission`; việc xếp bảng vào chức năng nằm ở `docs/csdl/function-map.json`.

**Quy mô:** 203 bảng, 3719 cột, 168 khóa ngoại, 4 schema: `admin` 61 bảng, `support` 6 bảng, `bpbd` 45 bảng, `btnn` 91 bảng.

## 1. Quy ước chung

| Mục | Quy ước |
|---|---|
| Schema | `admin` quản trị + nhật ký · `support` hỗ trợ người dùng dùng chung · `bpbd` biện pháp bảo đảm (đăng ký, phí, nghiệp vụ chuyên ngành) · `btnn` bồi thường nhà nước (vụ việc, báo cáo) |
| Khóa chính | `id uuid` - UUID v7 sinh ở Java (`@UuidGenerator(style = VERSION_7)`); trigger `tr_<bảng>_id_v7` lo INSERT bằng SQL |
| Thứ tự cột | Khóa chính → cột nghiệp vụ → cột kỹ thuật |
| Cột kỹ thuật | `is_deleted` (xóa mềm), `version` (khóa lạc quan), `created_by` (= `admin.account.id`), `created_at`, `updated_by`, `updated_at`. Bảng chi tiết KHÔNG liệt kê lại các cột này, chỉ ghi bảng có cột nào |
| Chuỗi rỗng | `''` coi như NULL: có CHECK `ck_<bảng>_<cột>_ne` cho cột chuỗi (không liệt kê trong tài liệu này); `EmptyToNullListener` đổi khi lưu |
| Phân vùng | 5 bảng nhật ký phân vùng theo tháng: `api_log`, `audit_log`, `error_log`, `external_call_log`, `login_log` |
| Khóa ngoại xuyên schema | Không đặt; tham chiếu sang schema khác kiểm ở service (ghi trong mô tả cột) |
| Mã danh mục | `[DM_xx]` trong mô tả cột = mã loại danh mục ở `admin.catalog_type` / `admin.catalog_item` |

## 2. Mục lục theo chức năng

- **1. Biện pháp bảo đảm (DKGD) + Cổng khách hàng** (45 bảng)
  - Hồ sơ đăng ký - lõi dùng chung: [`bpbd.dossier`](#bpbd-dossier), [`bpbd.dossier_version`](#bpbd-dossier-version), [`bpbd.party`](#bpbd-party), [`bpbd.asset`](#bpbd-asset), [`bpbd.asset_vehicle`](#bpbd-asset-vehicle), [`bpbd.asset_vehicle_registered`](#bpbd-asset-vehicle-registered), [`bpbd.dossier_history`](#bpbd-dossier-history), [`bpbd.dossier_signature`](#bpbd-dossier-signature), [`bpbd.workflow_transition`](#bpbd-workflow-transition), [`bpbd.registration`](#bpbd-registration), [`bpbd.asset_index`](#bpbd-asset-index), [`bpbd.screening_sample`](#bpbd-screening-sample)
  - Tiếp nhận hồ sơ (`DKGD_TIEP_NHAN`): [`bpbd.paper_intake`](#bpbd-paper-intake), [`bpbd.intake_document`](#bpbd-intake-document)
  - Đăng ký thông báo xử lý tài sản (`KH_TB_XU_LY_TS`): [`bpbd.disposal_notice`](#bpbd-disposal-notice)
  - Chỉnh lý thông tin/Hủy/Khôi phục đăng ký (`DKGD_CHINH_LY`): [`bpbd.correction_request`](#bpbd-correction-request), [`bpbd.correction_request_event`](#bpbd-correction-request-event), [`bpbd.correction_request_file`](#bpbd-correction-request-file), [`bpbd.correction_request_signature`](#bpbd-correction-request-signature)
  - Lọc phiếu trùng lặp (`DKGD_LOC_TRUNG`): [`bpbd.duplicate_review`](#bpbd-duplicate-review)
  - Quản lý cấp mã số sử dụng CSDL (`DKGD_MA_CSDL`): [`bpbd.db_access_request`](#bpbd-db-access-request), [`bpbd.db_access_request_history`](#bpbd-db-access-request-history)
  - Quản lý Biểu phí (`QTHT_BIEU_PHI`): [`bpbd.fee_schedule`](#bpbd-fee-schedule)
  - Quản lý thu phí/hoàn phí (`QLP_THU_PHI`): [`bpbd.receivable`](#bpbd-receivable), [`bpbd.fee_collection`](#bpbd-fee-collection), [`bpbd.fee_refund`](#bpbd-fee-refund)
  - Quản lý đối soát thanh toán (`QTHT_DOI_SOAT`): [`bpbd.payment_transaction`](#bpbd-payment-transaction), [`bpbd.reconciliation`](#bpbd-reconciliation), [`bpbd.reconciliation_history`](#bpbd-reconciliation-history)
  - Quản lý tham mưu xây dựng VBQPPL, chương trình, KH công tác (`DKGD_THAM_MUU`): [`bpbd.legal_draft`](#bpbd-legal-draft), [`bpbd.legal_review`](#bpbd-legal-review), [`bpbd.work_plan`](#bpbd-work-plan)
  - Quản lý kiểm tra và theo dõi thi hành pháp luật (`DKGD_KIEM_TRA_THEO_DOI`): [`bpbd.oversight_plan`](#bpbd-oversight-plan), [`bpbd.oversight_member`](#bpbd-oversight-member), [`bpbd.oversight_round`](#bpbd-oversight-round), [`bpbd.oversight_round_history`](#bpbd-oversight-round-history), [`bpbd.oversight_result`](#bpbd-oversight-result)
  - Quản lý hướng dẫn nghiệp vụ và thẩm định (`DKGD_HUONG_DAN_THAM_DINH`): [`bpbd.guidance_request`](#bpbd-guidance-request), [`bpbd.appraisal_request`](#bpbd-appraisal-request)
  - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học (`DKGD_TAP_HUAN_NCKH`): [`bpbd.training_plan`](#bpbd-training-plan), [`bpbd.research_topic`](#bpbd-research-topic), [`bpbd.research_milestone`](#bpbd-research-milestone), [`bpbd.misc_content`](#bpbd-misc-content)
  - Quản lý tiếp công dân và giải quyết khiếu nại, tố cáo (`DKGD_TIEP_CONG_DAN`): [`bpbd.citizen_case`](#bpbd-citizen-case)
  - Nghiệp vụ chuyên ngành - tệp đính kèm dùng chung: [`bpbd.work_attachment`](#bpbd-work-attachment)
- **2. Hỗ trợ người dùng (dùng chung BPBĐ và BTNN)** (6 bảng)
  - Quản lý yêu cầu hỗ trợ (`HTND_YEU_CAU`): [`support.support_request`](#support-support-request), [`support.support_request_file`](#support-support-request-file), [`support.support_request_reply`](#support-support-request-reply)
  - Quản lý câu hỏi và trả lời thường gặp (`HTND_FAQ`): [`support.faq`](#support-faq)
  - Quản lý thông tin tư liệu VBQPPL (`HTND_VBQPPL`): [`support.legal_document`](#support-legal-document)
  - Tệp đính kèm FAQ / VBQPPL: [`support.resource_file`](#support-resource-file)
- **3. Bồi thường nhà nước (BTNN)** (91 bảng)
  - Hồ sơ vụ việc - lõi dùng chung: [`btnn.claim`](#btnn-claim), [`btnn.claim_attachment`](#btnn-claim-attachment), [`btnn.claim_damage`](#btnn-claim-damage), [`btnn.claim_handler`](#btnn-claim-handler), [`btnn.claim_collaborator`](#btnn-claim-collaborator), [`btnn.claim_supplement_request`](#btnn-claim-supplement-request), [`btnn.claim_verification_round`](#btnn-claim-verification-round), [`btnn.claim_redo`](#btnn-claim-redo)
  - Phê duyệt luồng ký BTNN (`BTNN_PHE_DUYET`): [`btnn.workflow_route`](#btnn-workflow-route), [`btnn.workflow_assignment`](#btnn-workflow-assignment), [`btnn.workflow_approval`](#btnn-workflow-approval), [`btnn.workflow_approval_level`](#btnn-workflow-approval-level), [`btnn.workflow_approval_document`](#btnn-workflow-approval-document), [`btnn.workflow_approval_signature`](#btnn-workflow-approval-signature), [`btnn.workflow_sign_box`](#btnn-workflow-sign-box), [`btnn.workflow_file_version`](#btnn-workflow-file-version), [`btnn.workflow_history`](#btnn-workflow-history)
  - Cấu hình luồng phân công/ký duyệt BTNN (`BTNN_LUONG_TIEP_NHAN`): [`btnn.intake_flow`](#btnn-intake-flow), [`btnn.intake_flow_step`](#btnn-intake-flow-step), [`btnn.intake_flow_step_unit`](#btnn-intake-flow-step-unit), [`btnn.intake_flow_step_position`](#btnn-intake-flow-step-position), [`btnn.intake_flow_step_group`](#btnn-intake-flow-step-group), [`btnn.intake_flow_business`](#btnn-intake-flow-business), [`btnn.intake_flow_version`](#btnn-intake-flow-version)
  - Giải quyết yêu cầu bồi thường (`BTNN_GIAI_QUYET`): [`btnn.claim_honour`](#btnn-claim-honour), [`btnn.claim_honour_postponement`](#btnn-claim-honour-postponement), [`btnn.claim_code_alias`](#btnn-claim-code-alias)
  - Quyết định giải quyết bồi thường (`BTNN_QUYET_DINH`): [`btnn.claim_decision`](#btnn-claim-decision), [`btnn.claim_decision_request`](#btnn-claim-decision-request), [`btnn.claim_decision_damage`](#btnn-claim-decision-damage), [`btnn.claim_decision_amendment`](#btnn-claim-decision-amendment), [`btnn.claim_decision_amendment_damage`](#btnn-claim-decision-amendment-damage), [`btnn.claim_decision_validity_log`](#btnn-claim-decision-validity-log), [`btnn.claim_decision_validity_doc`](#btnn-claim-decision-validity-doc)
  - Quản lý kinh phí bồi thường (`BTNN_KINH_PHI`): [`btnn.funding_request`](#btnn-funding-request), [`btnn.funding_request_item`](#btnn-funding-request-item), [`btnn.funding_request_document`](#btnn-funding-request-document), [`btnn.funding_request_attachment`](#btnn-funding-request-attachment), [`btnn.funding_recovery_entry`](#btnn-funding-recovery-entry), [`btnn.funding_payment_entry`](#btnn-funding-payment-entry), [`btnn.funding_request_link`](#btnn-funding-request-link)
  - Xem xét trách nhiệm hoàn trả (`BTNN_HOAN_TRA`): [`btnn.reimbursement`](#btnn-reimbursement), [`btnn.reimbursement_officer`](#btnn-reimbursement-officer), [`btnn.reimbursement_payment`](#btnn-reimbursement-payment), [`btnn.reimbursement_unit`](#btnn-reimbursement-unit), [`btnn.reimbursement_decision`](#btnn-reimbursement-decision), [`btnn.reimbursement_decision_officer`](#btnn-reimbursement-decision-officer), [`btnn.reimbursement_council_member`](#btnn-reimbursement-council-member), [`btnn.reimbursement_attachment`](#btnn-reimbursement-attachment)
  - Quản lý chấm điểm công tác BTNN (`BTNN_CHAM_DIEM`): [`btnn.scoring_period`](#btnn-scoring-period), [`btnn.scoring_result`](#btnn-scoring-result), [`btnn.scoring_result_option`](#btnn-scoring-result-option), [`btnn.scoring_event`](#btnn-scoring-event), [`btnn.scoring_attachment`](#btnn-scoring-attachment), [`btnn.scoring_initiative`](#btnn-scoring-initiative)
  - Bộ tiêu chí chấm điểm (`BTNN_BO_TIEU_CHI`): [`btnn.scoring_criterion`](#btnn-scoring-criterion), [`btnn.scoring_criterion_option`](#btnn-scoring-criterion-option)
  - Xây dựng chiến lược, chính sách về công tác BTNN (`BTNN_CHIEN_LUOC`): [`btnn.strategy_policy`](#btnn-strategy-policy)
  - Văn bản, biểu mẫu, sổ sách về công tác BTNN theo thẩm quyền (`BTNN_VAN_BAN_BIEU_MAU`): [`btnn.issued_document`](#btnn-issued-document)
  - Văn bản chỉ đạo, điều hành do Trung ương ban hành (`BTNN_VB_CHI_DAO_TW`): [`btnn.directive_document`](#btnn-directive-document)
  - Tập huấn, bồi dưỡng (`BTNN_TAP_HUAN`): [`btnn.training_plan`](#btnn-training-plan)
  - Hợp tác quốc tế (`BTNN_HOP_TAC_QT`): [`btnn.international_cooperation`](#btnn-international-cooperation)
  - Phối hợp thực hiện công tác BTNN (`BTNN_PHOI_HOP_TO_TUNG`): [`btnn.judicial_coordination`](#btnn-judicial-coordination)
  - Giải đáp vướng mắc trong việc áp dụng pháp luật về TNBTCNN (`BTNN_GIAI_DAP_VM`): [`btnn.legal_inquiry`](#btnn-legal-inquiry)
  - Thông tin đầu mối thực hiện công tác BTNN (`BTNN_DAU_MOI`): [`btnn.focal_version`](#btnn-focal-version), [`btnn.focal_member`](#btnn-focal-member), [`btnn.focal_version_change`](#btnn-focal-version-change)
  - Thông tin từ các CSDL có liên quan đến công tác BTNN (`BTNN_CSDL_LQ`): [`btnn.related_database_record`](#btnn-related-database-record)
  - Hướng dẫn nghiệp vụ (`BTNN_HUONG_DAN`): [`btnn.guidance_case`](#btnn-guidance-case)
  - Theo dõi, đôn đốc công tác BTNN (`BTNN_THEO_DOI`): [`btnn.supervision_case`](#btnn-supervision-case)
  - Kiểm tra công tác BTNN (`BTNN_KIEM_TRA`): [`btnn.inspection`](#btnn-inspection), [`btnn.inspection_member`](#btnn-inspection-member)
  - Khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN (`BTNN_KNTC`): [`btnn.complaint_case`](#btnn-complaint-case)
  - Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường (`BTNN_HO_TRO_NBTH`): [`btnn.victim_support`](#btnn-victim-support)
  - Kiến nghị cơ quan có thẩm quyền xử lý vi phạm (`BTNN_KN_XU_LY_VP`): [`btnn.violation_recommendation`](#btnn-violation-recommendation)
  - Kiến nghị người có thẩm quyền kháng nghị bản án (`BTNN_KN_KHANG_NGHI`): [`btnn.appeal_recommendation`](#btnn-appeal-recommendation)
  - Yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT (`BTNN_YC_HUY_QD`): [`btnn.decision_cancel_request`](#btnn-decision-cancel-request)
  - Kiến nghị Thủ trưởng cơ quan xem xét lại quyết định hoàn trả (`BTNN_KN_XEM_XET_HT`): [`btnn.reimbursement_review`](#btnn-reimbursement-review)
  - Nghiệp vụ quản lý nhà nước BTNN - bảng dùng chung: [`btnn.management_attachment`](#btnn-management-attachment), [`btnn.management_response`](#btnn-management-response)
  - Hỏi đáp nghiệp vụ (`BTNN_HOI_DAP_NGHIEP_VU`): [`btnn.business_question`](#btnn-business-question)
  - Quản lý kỳ báo cáo, nhập liệu biểu mẫu Thông tư 08/2019/TT-BTP (`BTNN_KY_BAO_CAO_TT08`): [`btnn.tt08_period`](#btnn-tt08-period), [`btnn.tt08_m01_row`](#btnn-tt08-m01-row), [`btnn.tt08_m05_row`](#btnn-tt08-m05-row), [`btnn.tt08_indicator`](#btnn-tt08-indicator), [`btnn.tt08_member_exclusion`](#btnn-tt08-member-exclusion)
  - Báo cáo công tác BTNN (`BTNN_BC_CONG_TAC`): [`btnn.work_report`](#btnn-work-report)
  - Cấu hình luồng báo cáo phân hệ Bồi thường nhà nước (`BTNN_LUONG_BAO_CAO`): [`btnn.report_flow`](#btnn-report-flow), [`btnn.report_flow_sender`](#btnn-report-flow-sender), [`btnn.report_flow_usage`](#btnn-report-flow-usage)
  - Cấu hình lựa chọn hình thức hiển thị thông tin về tình hình quản lý công tác BTNN (`BTNN_DB_CAU_HINH`): [`btnn.btnn_dashboard_config`](#btnn-btnn-dashboard-config)
- **4. Quản trị hệ thống (QTHT)** (55 bảng)
  - Quản lý nội dung (CMS) (`QTHT_CMS`): [`admin.cms_layout_version`](#admin-cms-layout-version), [`admin.cms_layout_row`](#admin-cms-layout-row), [`admin.cms_layout_cell`](#admin-cms-layout-cell), [`admin.cms_content_block`](#admin-cms-content-block), [`admin.cms_item`](#admin-cms-item), [`admin.cms_area_style`](#admin-cms-area-style), [`admin.site_language`](#admin-site-language)
  - Quản lý chức năng (`QTHT_QUYEN`): [`admin.permission`](#admin-permission), [`admin.role_permission`](#admin-role-permission)
  - Quản lý vai trò (`QTHT_VAI_TRO`): [`admin.role`](#admin-role), [`admin.account_role`](#admin-account-role)
  - Quản lý cơ cấu tổ chức (`QTHT_TO_CHUC`): [`admin.org_unit`](#admin-org-unit), [`admin.org_unit_change`](#admin-org-unit-change), [`admin.org_unit_succession`](#admin-org-unit-succession), [`admin.org_unit_report_role`](#admin-org-unit-report-role), [`admin.org_unit_proxy`](#admin-org-unit-proxy)
  - Quản lý nhóm người dùng (`QTHT_NHOM_ND`): [`admin.user_group`](#admin-user-group), [`admin.user_group_role`](#admin-user-group-role), [`admin.account_group`](#admin-account-group)
  - Quản lý tài khoản cán bộ (`QTHT_TK_CAN_BO`): [`admin.account`](#admin-account)
  - Quản lý tài khoản khách hàng (`QTHT_TK_KHACH_HANG`): [`admin.customer`](#admin-customer), [`admin.customer_attachment`](#admin-customer-attachment)
  - Quản lý loại danh mục (`QTHT_LOAI_DANH_MUC`): [`admin.catalog_type`](#admin-catalog-type), [`admin.catalog_value_source`](#admin-catalog-value-source)
  - Quản lý danh mục (`QTHT_DANH_MUC`): [`admin.catalog_item`](#admin-catalog-item), [`admin.catalog_item_unit`](#admin-catalog-item-unit), [`admin.catalog_item_dependency`](#admin-catalog-item-dependency)
  - Danh mục Địa bàn (`QTHT_DIA_BAN`): [`admin.admin_unit`](#admin-admin-unit), [`admin.admin_unit_change`](#admin-admin-unit-change)
  - Quản lý cấu hình (`QTHT_CAU_HINH`): [`admin.config`](#admin-config), [`admin.config_entry`](#admin-config-entry)
  - Quản lý sổ văn bản (`QTHT_SO_VAN_BAN`): [`admin.doc_number_sequence`](#admin-doc-number-sequence)
  - Quản lý mẫu văn bản (`QTHT_MAU_VAN_BAN`): [`admin.document_template_version`](#admin-document-template-version)
  - Quản lý hàng đợi email (`QTHT_EMAIL`): [`admin.email_queue`](#admin-email-queue), [`admin.email_template`](#admin-email-template)
  - Quản lý lịch làm việc (`QTHT_LICH_LAM_VIEC`): [`admin.work_calendar`](#admin-work-calendar), [`admin.work_calendar_weekday`](#admin-work-calendar-weekday), [`admin.work_calendar_day_off`](#admin-work-calendar-day-off)
  - Quản lý sao lưu dữ liệu (`QTHT_SAO_LUU`): [`admin.backup_history`](#admin-backup-history)
  - Lịch sử chạy tiến trình (`QTHT_LICH_SU_JOB`): [`admin.job_run`](#admin-job-run), [`admin.job_watermark`](#admin-job-watermark)
  - Kết nối chia sẻ dữ liệu (`QTHT_KET_NOI`): [`admin.partner`](#admin-partner), [`admin.partner_api`](#admin-partner-api), [`admin.partner_nonce`](#admin-partner-nonce), [`admin.inbox`](#admin-inbox), [`admin.inbox_file`](#admin-inbox-file)
  - Quản lý lịch sử thay đổi (`QTHT_NHAT_KY`): [`admin.audit_log`](#admin-audit-log)
  - Quản lý nhật ký hệ thống (`QTHT_LOG_API`): [`admin.api_log`](#admin-api-log)
  - Nhật ký tích hợp hệ thống (`QTHT_LOG_NGOAI`): [`admin.external_call_log`](#admin-external-call-log)
  - Nhật ký đồng bộ Dịch vụ công (`QTHT_DONG_BO_DVC`): [`admin.dvc_sync_log`](#admin-dvc-sync-log), [`admin.dvc_sync_attempt`](#admin-dvc-sync-attempt), [`admin.dvc_result_file`](#admin-dvc-result-file), [`admin.gqtthc_event`](#admin-gqtthc-event)
  - Quản lý nhật ký đăng nhập (`QTHT_LOG_DANG_NHAP`): [`admin.login_log`](#admin-login-log)
  - Quản lý nhật ký lỗi (`QTHT_LOG_LOI`): [`admin.error_log`](#admin-error-log)
- **5. Hạ tầng dùng chung (không gắn một màn cụ thể)** (6 bảng)
  - Tệp, thông báo, danh mục thông điệp: [`admin.file_object`](#admin-file-object), [`admin.notification`](#admin-notification), [`admin.message`](#admin-message), [`admin.menu_visit`](#admin-menu-visit)
  - Ký số USB Token (phiên ký và văn bản trong phiên): [`admin.sign_session`](#admin-sign-session), [`admin.sign_item`](#admin-sign-item)

## 3. Chi tiết theo chức năng

### 3.1. Biện pháp bảo đảm (DKGD) + Cổng khách hàng

> Cổng khách hàng không có bảng riêng: các màn Đăng ký / Thay đổi / Xóa / Thông báo xử lý tài sản / Quản lý yêu cầu đã đăng ký ghi vào cùng bộ bảng hồ sơ của phân hệ này.

#### 3.1.1. Hồ sơ đăng ký - lõi dùng chung

Dùng chung cho Tiếp nhận, Kiểm tra và xử lý hồ sơ (4 màn con), Ký duyệt, Tra cứu và các màn đăng ký ở cổng khách hàng (KH_DK, KH_DK_THAY_DOI, KH_DK_XOA, KH_YC_DA_DANG_KY). Nội dung hồ sơ lưu theo phiên bản bất biến.

| Bảng | Mô tả |
|---|---|
| [`bpbd.dossier`](#bpbd-dossier) | Hồ sơ đăng ký - một lượt thủ tục. WebAdmin-025, SRS_Xu_ly_Phieu_dang_ky_Can_bo.md |
| [`bpbd.dossier_version`](#bpbd-dossier-version) | Phiên bản nội dung hồ sơ. BẤT BIẾN: chỉ INSERT, không UPDATE/DELETE - có trigger cưỡng chế. |
| [`bpbd.party`](#bpbd-party) | Chủ thể của một phiên bản hồ sơ. Bất biến theo phiên bản, không UPDATE. |
| [`bpbd.asset`](#bpbd-asset) | Tài sản bảo đảm theo phiên bản. Một hồ sơ chọn được nhiều loại tài sản cùng lúc. |
| [`bpbd.asset_vehicle`](#bpbd-asset-vehicle) | Ô tô, mô tô, xe gắn máy, xe máy chuyên dùng - loại định danh bằng số khung. |
| [`bpbd.asset_vehicle_registered`](#bpbd-asset-vehicle-registered) | Tàu cá, phương tiện đường thủy nội địa, đường sắt - định danh bằng số đăng ký thay vì số khung. |
| [`bpbd.dossier_history`](#bpbd-dossier-history) | Lịch sử chuyển trạng thái. BẤT BIẾN: chỉ INSERT - có trigger cưỡng chế. |
| [`bpbd.dossier_signature`](#bpbd-dossier-signature) | Vết ký số văn bản kết quả. is_simulated = true là ký mô phỏng, chưa có giá trị pháp lý. |
| [`bpbd.workflow_transition`](#bpbd-workflow-transition) | Bước chuyển trạng thái hợp lệ. Không có hàng ở đây nghĩa là hành động đó bị cấm. |
| [`bpbd.registration`](#bpbd-registration) | Đăng ký biện pháp bảo đảm - kết quả pháp lý ứng với một Số đăng ký. Xem Mục 5.2 tài liệu thiết kế. |
| [`bpbd.asset_index`](#bpbd-asset-index) | Bảng phẳng tra cứu công khai. Dẫn xuất - dựng lại được hoàn toàn từ registration + dossier_version. |
| [`bpbd.screening_sample`](#bpbd-screening-sample) | Dữ liệu GIẢ LẬP cho bốn lớp sàng lọc trước khi gửi hồ sơ (UC024 chức năng 8 TH2-TH5) |

<a id="bpbd-dossier"></a>

##### `bpbd.dossier`

Hồ sơ đăng ký - một lượt thủ tục. WebAdmin-025, SRS_Xu_ly_Phieu_dang_ky_Can_bo.md

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `dossier_code` | varchar(50) |  |  | Mã hồ sơ TTHC để khách hàng tra cứu tiến độ. NULL khi còn là nháp, cấp lúc gửi hồ sơ. |
| 3 | `registration_id` | uuid |  |  | NULL khi là Đăng ký lần đầu (Số đăng ký chưa tồn tại). Cùng schema bpbd nên được đặt khóa ngoại. |
| 4 | `registration_type` | varchar(30) | x |  | Loại hình đăng ký [DM_04]: lần đầu, thay đổi, xóa, thông báo xử lý tài sản, chỉnh lý, hủy, khôi phục. |
| 5 | `channel` | varchar(10) | x |  | ONLINE (khách hàng tự nộp, DVC, API đối tác) hoặc OFFLINE (nộp giấy tại quầy, bưu chính). |
| 6 | `source` | varchar(20) | x |  | Nguồn tiếp nhận. Chi phối quyền sửa hồ sơ ở tab Chờ duyệt theo [BR-DK-030]. |
| 7 | `status` | varchar(30) | x |  | Trạng thái hồ sơ. PENDING_APPROVAL chỉ có ở hồ sơ giấy đã Gửi duyệt; APPROVED_PENDING_DELIVERY chỉ có ở Yêu cầu cung cấp bản sao giấy. |
| 8 | `center_code` | varchar(20) |  |  | Trung tâm đăng ký tiếp nhận [DM_08]. NULL chỉ khi còn là nháp, bắt buộc từ lúc gửi hồ sơ. |
| 9 | `customer_account_id` | uuid |  |  | admin.account của khách hàng nộp hồ sơ. ID trần, KHÔNG khóa ngoại vì khác schema (quy tắc B1). |
| 10 | `assignee_account_id` | uuid |  |  | admin.account của cán bộ được phân công. ID trần, không khóa ngoại (B1). |
| 11 | `signer_account_id` | uuid |  |  | admin.account của Lãnh đạo ký số. ID trần, không khóa ngoại (B1). |
| 12 | `fee_amount` | numeric(18,0) |  |  | Mức phí của hồ sơ, chép lại lúc tiếp nhận. |
| 13 | `is_fee_exempt` | boolean | x | false | TRUE khi tài khoản thuộc đối tượng miễn phí - hồ sơ đi thẳng sang chờ xử lý, bỏ qua bước thu phí. |
| 14 | `submitted_at` | timestamptz |  |  | Thời điểm khách GỬI hồ sơ - mốc tính hạn xử lý, khác thời điểm tạo bản nháp. |
| 15 | `completed_at` | timestamptz |  |  | Thời điểm hồ sơ xử lý xong. |
| 16 | `result_attachment_id` | uuid |  |  | admin.attachment chứa PDF văn bản chứng nhận đã ký số. ID trần, không khóa ngoại (B1). |
| 17 | `disposal_notice_id` | uuid |  |  | Thông báo xử lý mà hồ sơ này tác động tới. Hồ sơ lần đầu trỏ tới thông báo nó sinh ra. |
| 18 | `notice_kind` | varchar(20) |  |  | Loại thông báo xử lý: FIRST/CHANGE/DELETE. Cột riêng chứ không chôn trong payload JSON vì hàng đợi cán bộ và báo cáo đều phải lọc theo nó. |
| 19 | `due_date` | date |  |  | Ngày hẹn trả kết quả, chốt lúc tiếp nhận theo tham số PARAM.DOSSIER_DUE_*. NULL khi còn là nháp. |
| 20 | `registered_at` | timestamptz |  |  | Thời điểm đăng ký của hồ sơ giấy: lần Gửi duyệt đầu tiên. Gửi duyệt lại sau khi bị trả lại không ghi đè. |
| 21 | `reserved_registration_no` | varchar(50) |  |  | Số đăng ký cấp lúc Gửi duyệt (Đăng ký lần đầu). Lãnh đạo ký số thì bản đăng ký dùng đúng số này. |
| 22 | `reserved_pin_code` | varchar(20) |  |  | Mã PIN cấp lúc Gửi duyệt, chỉ Đăng ký lần đầu. Sinh bằng SecureRandom; chuyển sang bản đăng ký khi ký số. |
| 23 | `pending_doc_kind` | varchar(30) |  |  | Loại văn bản đang chờ Lãnh đạo ký: REFUSAL_NOTICE (Thông báo từ chối) \| CERT_NEW \| CERT_CHANGE (Văn bản chứng nhận). |
| 24 | `version_registration_no` | varchar(50) |  |  | Số đăng ký của chính phiên bản này (lần đầu = số lần đầu; thay đổi -TĐn; xóa -XOA). NULL khi chưa cấp hoặc loại hồ sơ không có số riêng. |
| 25 | `pending_doc_no` | varchar(50) |  |  | Số Thông báo từ chối đã cấp lúc lập dự thảo (dạng [STT]/TBTC-[Trung tâm]); giữ để dựng lại văn bản lúc Lãnh đạo ký với ngày ký mới mà không cấp số khác. Trống khi không có văn bản đang chờ ký hoặc văn bản không mang số riêng |
| 26 | `pending_doc_guidance` | text |  |  | Hướng dẫn hoàn thiện / tóm tắt nội dung thay đổi Cán bộ nhập lúc trình ký, giữ để dựng lại văn bản đang chờ ký lúc Lãnh đạo ký |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_dossier_code`: `(dossier_code)`
- Khóa ngoại `dossier_disposal_notice_id_fkey`: `(disposal_notice_id)` → [`bpbd.disposal_notice`](#bpbd-disposal-notice) `(id)`
- Khóa ngoại `dossier_registration_id_fkey`: `(registration_id)` → [`bpbd.registration`](#bpbd-registration) `(id)`
- Ràng buộc `ck_dossier_center_required`: `(((center_code IS NOT NULL) OR ((status) = 'DRAFT')))`
- Ràng buộc `ck_dossier_channel`: `(((channel) = ANY (ARRAY['ONLINE', 'OFFLINE'])))`
- Ràng buộc `ck_dossier_code_required`: `(((dossier_code IS NOT NULL) OR ((status) = 'DRAFT')))`
- Ràng buộc `ck_dossier_draft_online_only`: `((((status) <> 'DRAFT') OR ((channel) = 'ONLINE')))`
- Ràng buộc `ck_dossier_fee_amount`: `(((fee_amount IS NULL) OR (fee_amount >= (0))))`
- Ràng buộc `ck_dossier_notice_kind`: `(((notice_kind IS NULL) OR ((notice_kind) = ANY (ARRAY['FIRST', 'CHANGE', 'DELETE']))))`
- Ràng buộc `ck_dossier_pending_doc_kind`: `(((pending_doc_kind IS NULL) OR ((pending_doc_kind) = ANY (ARRAY['REFUSAL_NOTICE', 'CERT_NEW', 'CERT_CHANGE']))))`
- Ràng buộc `ck_dossier_source`: `(((source) = ANY (ARRAY['CUSTOMER', 'OFFICER_ENTRY', 'PARTNER_API', 'NATIONAL_PORTAL'])))`
- Ràng buộc `ck_dossier_status`: `(((status) = ANY (ARRAY['DRAFT', 'PENDING_FEE', 'PENDING_PROCESSING', 'PENDING_APPROVAL', 'APPROVED_PENDING_SIGN', 'PENDING_SIGNATURE', 'RETURNED', 'APPROVED_PENDING_DELIVERY', 'COMPLETED', 'REJECTED'])))`
- Chỉ mục `ix_dossier_customer`: `(customer_account_id, submitted_at DESC)`
- Chỉ mục `ix_dossier_notice`: `(disposal_notice_id)`
- Chỉ mục `ix_dossier_queue`: `(center_code, status, submitted_at)`
- Chỉ mục `ix_dossier_registration`: `(registration_id)`
- Chỉ mục duy nhất `uq_dossier_reserved_registration_no`: `((CASE WHEN (reserved_registration_no IS NOT NULL) THEN reserved_registration_no END))`
- Chỉ mục duy nhất `uq_dossier_version_registration_no`: `((CASE WHEN (version_registration_no IS NOT NULL) THEN version_registration_no END))`

<a id="bpbd-dossier-version"></a>

##### `bpbd.dossier_version`

Phiên bản nội dung hồ sơ. BẤT BIẾN: chỉ INSERT, không UPDATE/DELETE - có trigger cưỡng chế.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `dossier_id` | uuid | x |  | Hồ sơ chứa phiên bản này. Mỗi lần sửa sinh một phiên bản mới, bản cũ giữ nguyên để tra lịch sử. |
| 3 | `version_no` | integer | x |  | Đánh số từ 1, tăng dần trong phạm vi một hồ sơ. Ứng dụng cấp số, không dùng sequence. |
| 4 | `payload` | jsonb | x |  | Toàn bộ nội dung phiếu tại thời điểm đó. Dùng để render lại nguyên trạng và tính diff, KHÔNG dùng để tra cứu. |
| 5 | `reason` | varchar(30) | x |  | Lý do sinh phiên bản. Phân biệt bản nháp, bản đã gửi, các lần gửi lại, bản do cán bộ nhập hộ và bản chỉnh lý. |
| 6 | `created_by_account_id` | uuid | x |  | admin.account của người tạo phiên bản. ID trần, KHÔNG khóa ngoại vì khác schema (quy tắc B1). |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Duy nhất `uq_dossier_version`: `(dossier_id, version_no)`
- Khóa ngoại `dossier_version_dossier_id_fkey`: `(dossier_id)` → [`bpbd.dossier`](#bpbd-dossier) `(id)`
- Ràng buộc `ck_dossier_version_no`: `((version_no >= 1))`
- Ràng buộc `ck_dossier_version_payload`: `((jsonb_typeof(payload) = 'object'))`
- Ràng buộc `ck_dossier_version_reason`: `(((reason) = ANY (ARRAY['DRAFT', 'SUBMIT', 'RESUBMIT_AFTER_REJECT', 'RESUBMIT_AFTER_RETURN', 'OFFICER_ENTRY', 'CORRECTION'])))`

<a id="bpbd-party"></a>

##### `bpbd.party`

Chủ thể của một phiên bản hồ sơ. Bất biến theo phiên bản, không UPDATE.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `dossier_version_id` | uuid | x |  | Phiên bản hồ sơ chứa chủ thể này. Sửa hồ sơ sinh phiên bản mới nên chủ thể cũ vẫn còn nguyên. |
| 3 | `party_role` | varchar(20) | x |  | GRANTOR = Bên bảo đảm (bên đưa tài sản); SECURED_PARTY = Bên nhận bảo đảm. Nhãn hiển thị đổi theo loại biện pháp (Bên thế chấp/Bên mua/Bên cầm cố...), giải ở tầng trình bày. |
| 4 | `subject_type` | varchar(30) | x |  | Loại chủ thể [DM_06]: công dân VN, tổ chức trong nước, người nước ngoài, tổ chức nước ngoài, người không quốc tịch... |
| 5 | `display_name` | varchar(255) | x |  | Tên dùng để hiển thị và tra cứu. Gộp từ Họ tên / Tên tổ chức / Tên - đặc tả tách ba ô theo loại chủ thể nhưng chỉ một ô có giá trị. |
| 6 | `date_of_birth` | date |  |  | Ngày sinh - chỉ có với công dân Việt Nam. |
| 7 | `id_number` | varchar(20) |  |  | Số CMND/CCCD, 12 chữ số. Chỉ có với công dân Việt Nam. |
| 8 | `tax_code` | varchar(50) |  |  | Mã số thuế - với chủ thể là tổ chức. |
| 9 | `passport_no` | varchar(50) |  |  | Số hộ chiếu - với người nước ngoài. |
| 10 | `passport_country` | varchar(50) |  |  | Quốc gia cấp hộ chiếu. |
| 11 | `residence_card_no` | varchar(255) |  |  | Số thẻ cư trú - với người không quốc tịch. |
| 12 | `country_code` | varchar(50) | x |  | Quốc gia trong địa chỉ của chủ thể. |
| 13 | `province_code` | varchar(100) |  |  | Mã [DM_13] khi quốc gia là Việt Nam; nếu khác thì đặc tả cho nhập tay nên lưu chuỗi tự do. |
| 14 | `ward_code` | varchar(100) |  |  | Phường/xã trong địa chỉ. |
| 15 | `address_detail` | varchar(1000) |  |  | Địa chỉ chi tiết - phần còn lại sau tỉnh và phường. |
| 16 | `sort_order` | integer | x | 0 | Thứ tự chủ thể trong hồ sơ - giữ đúng thứ tự người dùng đã khai. |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Khóa ngoại `party_dossier_version_id_fkey`: `(dossier_version_id)` → [`bpbd.dossier_version`](#bpbd-dossier-version) `(id)`
- Ràng buộc `ck_party_role`: `(((party_role) = ANY (ARRAY['GRANTOR', 'SECURED_PARTY'])))`
- Chỉ mục `ix_party_version`: `(dossier_version_id, party_role, sort_order)`

<a id="bpbd-asset"></a>

##### `bpbd.asset`

Tài sản bảo đảm theo phiên bản. Một hồ sơ chọn được nhiều loại tài sản cùng lúc.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `dossier_version_id` | uuid | x |  | Phiên bản hồ sơ chứa tài sản này. |
| 3 | `asset_type` | varchar(30) | x |  | Loại tài sản bảo đảm [DM_07]. Không dùng CHECK: danh mục do QTHT quản lý, thêm loại không nên phải sửa DDL. |
| 4 | `description` | varchar(2000) |  |  | Mô tả tự do. Là toàn bộ nội dung với các loại không có bảng con (quyền tài sản, hàng luân chuyển, cây hằng năm, động sản khác). |
| 5 | `sort_order` | integer | x | 0 | Thứ tự tài sản trong hồ sơ. |
| 6 | `right_name` | varchar(500) |  |  | Tên quyền - bắt buộc khi asset_type = QUYEN_TAI_SAN. |
| 7 | `right_basis` | varchar(2000) |  |  | Căn cứ phát sinh quyền - bắt buộc khi asset_type = QUYEN_TAI_SAN. |
| 8 | `goods_kind` | varchar(20) |  |  | ROTATING = hàng hóa luân chuyển, WAREHOUSE = kho hàng. Chỉ dùng khi asset_type = HANG_HOA. |
| 9 | `goods_value_desc` | varchar(2000) |  |  | Giá trị hàng hóa hoặc tên, loại hàng hóa - bắt buộc khi asset_type = HANG_HOA. |
| 10 | `warehouse_address` | varchar(1000) |  |  | Địa chỉ kho hàng - bắt buộc khi goods_kind = WAREHOUSE. |
| 11 | `warehouse_mark` | varchar(500) |  |  | Số hiệu kho hàng hoặc dấu hiệu khác của vị trí kho hàng. |
| 12 | `securities_registered_at` | timestamptz |  |  | Thời điểm đăng ký tại Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam. Mockup nhập rời giờ/phút/ngày/tháng/năm, lưu về một mốc thời gian. |
| 13 | `disposal_reason` | varchar(500) |  |  | Lý do xử lý tài sản - bắt buộc với hồ sơ Thông báo xử lý tài sản bảo đảm [DM_04_06]. |
| 14 | `disposal_date` | date |  |  | Thời gian dự kiến bắt đầu thu giữ hoặc xử lý. Không nhỏ hơn ngày nộp hồ sơ. |
| 15 | `disposal_location` | varchar(500) |  |  | Địa điểm dự kiến tiến hành xử lý tài sản. |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Khóa ngoại `asset_dossier_version_id_fkey`: `(dossier_version_id)` → [`bpbd.dossier_version`](#bpbd-dossier-version) `(id)`
- Chỉ mục `ix_asset_version`: `(dossier_version_id, sort_order)`

<a id="bpbd-asset-vehicle"></a>

##### `bpbd.asset_vehicle`

Ô tô, mô tô, xe gắn máy, xe máy chuyên dùng - loại định danh bằng số khung.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `asset_id` | uuid | x |  | Tài sản gốc mà dòng này mô tả chi tiết. |
| 3 | `vehicle_name` | varchar(50) |  |  | Tên phương tiện [DM_41] |
| 4 | `brand_color` | varchar(255) |  |  | Nhãn hiệu và màu sơn phương tiện. |
| 5 | `chassis_no` | varchar(50) |  |  | KHÔNG có ràng buộc duy nhất toàn hệ thống, kể cả với dữ liệu lịch sử: một tài sản được bảo đảm cho nhiều nghĩa vụ (thế chấp thứ cấp). Chặn trùng chỉ làm trong phạm vi một hồ sơ, ở tầng ứng dụng. |
| 6 | `engine_no` | varchar(50) |  |  | Số máy. |
| 7 | `plate_no` | varchar(50) |  |  | Biển số. |
| 8 | `sort_order` | integer | x | 0 | Thứ tự trong danh sách phương tiện của hồ sơ. |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Khóa ngoại `asset_vehicle_asset_id_fkey`: `(asset_id)` → [`bpbd.asset`](#bpbd-asset) `(id)`
- Ràng buộc `ck_asset_vehicle_chassis`: `(((chassis_no) ~ '^[A-Za-z0-9-]+$'))`
- Ràng buộc `ck_asset_vehicle_engine`: `(((engine_no IS NULL) OR ((engine_no) ~ '^[A-Za-z0-9-]+$')))`
- Chỉ mục `ix_asset_vehicle_asset`: `(asset_id, sort_order)`

<a id="bpbd-asset-vehicle-registered"></a>

##### `bpbd.asset_vehicle_registered`

Tàu cá, phương tiện đường thủy nội địa, đường sắt - định danh bằng số đăng ký thay vì số khung.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `asset_id` | uuid | x |  | Tài sản gốc mà dòng này mô tả chi tiết. |
| 3 | `vehicle_name` | varchar(255) | x |  | Tên phương tiện đã đăng ký quyền sở hữu. |
| 4 | `owner_name` | varchar(255) |  |  | Chủ phương tiện có thể KHÁC bên bảo đảm - đặc tả có cảnh báo "không chính chủ", nên phải lưu riêng. |
| 5 | `registration_no` | varchar(50) |  |  | Số giấy đăng ký phương tiện. |
| 6 | `issuing_authority` | varchar(255) |  |  | Cơ quan cấp giấy đăng ký. |
| 7 | `vehicle_class` | varchar(100) |  |  | Loại phương tiện (tàu bay, tàu biển, phương tiện giao thông cơ giới...). |
| 8 | `sort_order` | integer | x | 0 | Thứ tự trong danh sách của hồ sơ. |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Khóa ngoại `asset_vehicle_registered_asset_id_fkey`: `(asset_id)` → [`bpbd.asset`](#bpbd-asset) `(id)`
- Chỉ mục `ix_asset_vehicle_reg_asset`: `(asset_id, sort_order)`

<a id="bpbd-dossier-history"></a>

##### `bpbd.dossier_history`

Lịch sử chuyển trạng thái. BẤT BIẾN: chỉ INSERT - có trigger cưỡng chế.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `dossier_id` | uuid | x |  | Hồ sơ bị chuyển trạng thái. |
| 3 | `from_status` | varchar(30) |  |  | NULL ở bản ghi đầu tiên - lúc đó hồ sơ chưa có trạng thái trước đó. |
| 4 | `to_status` | varchar(30) | x |  | Trạng thái sau khi chuyển. |
| 5 | `action_code` | varchar(30) | x |  | Thao tác đã thực hiện: duyệt, từ chối, trình ký, trả lại... |
| 6 | `reason` | text |  |  | Lý do - bắt buộc với thao tác từ chối và trả lại. |
| 7 | `actor_account_id` | uuid | x |  | admin.account của người thực hiện. ID trần, không khóa ngoại vì khác schema (B1). |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Khóa ngoại `dossier_history_dossier_id_fkey`: `(dossier_id)` → [`bpbd.dossier`](#bpbd-dossier) `(id)`
- Chỉ mục `ix_dossier_history_dossier`: `(dossier_id, created_at)`

<a id="bpbd-dossier-signature"></a>

##### `bpbd.dossier_signature`

Vết ký số văn bản kết quả. is_simulated = true là ký mô phỏng, chưa có giá trị pháp lý.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `dossier_id` | uuid | x |  | Hồ sơ được ký. |
| 3 | `file_id` | uuid |  |  | admin.file_object chứa văn bản đã ký. |
| 4 | `provider` | varchar(50) | x |  | Nhà cung cấp chữ ký số. |
| 5 | `serial_number` | varchar(100) | x |  | Số sê-ri chứng thư số đã dùng. |
| 6 | `subject` | varchar(255) |  |  | Thông tin chủ thể trên chứng thư số. |
| 7 | `signer_account_id` | uuid |  |  | admin.account.id của người ký. |
| 8 | `signed_at` | timestamptz | x |  | Thời điểm ký. |
| 9 | `is_simulated` | boolean | x |  | TRUE khi ký ở chế độ MÔ PHỎNG (chưa có USB token). Lọc cột này ra đúng danh sách hồ sơ phải ký lại khi có thiết bị. |
| 10 | `sign_method` | varchar(10) |  |  | Hình thức ký: USB (USB Token) hoặc BYPASS (ký giả lập ở môi trường thử); trống ở vết ký mô phỏng cũ, trước khi có phiên ký |
| 11 | `sign_item_id` | uuid |  |  | Văn bản trong phiên ký sinh ra vết này (admin.sign_item.id) - ID trần, khác schema; trống ở vết cũ |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Khóa ngoại `dossier_signature_dossier_id_fkey`: `(dossier_id)` → [`bpbd.dossier`](#bpbd-dossier) `(id)`
- Ràng buộc `ck_dossier_signature_method`: `(((sign_method IS NULL) OR ((sign_method) = ANY ((ARRAY['USB', 'BYPASS'])))))`
- Chỉ mục `ix_dossier_signature_dossier`: `(dossier_id)`
- Chỉ mục `ix_dossier_signature_simulated`: `(is_simulated)`

<a id="bpbd-workflow-transition"></a>

##### `bpbd.workflow_transition`

Bước chuyển trạng thái hợp lệ. Không có hàng ở đây nghĩa là hành động đó bị cấm.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `dossier_group` | varchar(30) | x |  | REGISTRATION_FORM \| INFO_REQUEST \| COPY_REQUEST. Mỗi nhóm thủ tục một bộ đường đi. |
| 3 | `channel` | varchar(10) | x |  | Kênh hồ sơ đến: trực tuyến hay hồ sơ giấy - hai kênh có luồng trạng thái khác nhau. |
| 4 | `from_status` | varchar(30) | x |  | Trạng thái nguồn cho phép thực hiện thao tác. |
| 5 | `action_code` | varchar(30) | x |  | Thao tác được phép ở trạng thái nguồn. |
| 6 | `to_status` | varchar(30) | x |  | Trạng thái đích sau khi thực hiện thao tác. |
| 7 | `permission_code` | varchar(50) | x |  | Khớp admin.permission.code. Không đặt khóa ngoại vì khác schema (quy tắc B1). |
| 8 | `is_reason_required` | boolean | x | false | TRUE thì bắt buộc nhập lý do - từ chối và trả lại đều phải nêu lý do cho khách hàng. |
| 9 | `is_sign_required` | boolean | x | false | Bước này có bắt buộc ký số hay không. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_workflow_transition`: `(dossier_group, channel, from_status, action_code)`
- Ràng buộc `ck_workflow_transition_channel`: `(((channel) = ANY (ARRAY['ONLINE', 'OFFLINE'])))`
- Ràng buộc `ck_workflow_transition_no_self_loop`: `(((from_status) <> (to_status)))`

<a id="bpbd-registration"></a>

##### `bpbd.registration`

Đăng ký biện pháp bảo đảm - kết quả pháp lý ứng với một Số đăng ký. Xem Mục 5.2 tài liệu thiết kế.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `registration_no` | varchar(50) | x |  | Số đăng ký. Quy tắc sinh chưa chốt - câu hỏi 10 Mục 12.2 tài liệu thiết kế. |
| 3 | `pin_code` | varchar(20) |  |  | Mã PIN tra cứu. PHẢI sinh bằng SecureRandom, tuyệt đối không suy ra từ id (UUIDv7 đoán được). |
| 4 | `center_code` | varchar(20) | x |  | Trung tâm đăng ký [DM_08]. Cơ sở lọc data scope của cán bộ. |
| 5 | `transaction_type` | varchar(30) | x |  | Loại hình giao dịch [DM_01]: Biện pháp bảo đảm \| Hợp đồng \| Thông báo xử lý tài sản. |
| 6 | `security_measure_type` | varchar(30) |  |  | Loại biện pháp bảo đảm [DM_02]. Chỉ có giá trị khi transaction_type là Biện pháp bảo đảm. |
| 7 | `contract_type` | varchar(30) |  |  | Loại hợp đồng [DM_03]. Chỉ có giá trị khi transaction_type là Hợp đồng. |
| 8 | `legal_status` | varchar(30) | x |  | Trạng thái pháp lý hiện hành của Số đăng ký, khác với trạng thái workflow của hồ sơ. |
| 9 | `current_version_id` | uuid | x |  | Trỏ bpbd.dossier_version đang có hiệu lực. Cùng schema nhưng để ID trần vì tham chiếu vòng. |
| 10 | `first_registered_at` | timestamptz | x |  | Thời điểm đăng ký LẦN ĐẦU - không đổi qua các lần thay đổi về sau. |
| 11 | `last_changed_at` | timestamptz | x |  | Thời điểm thay đổi gần nhất. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_registration_no`: `(registration_no)`
- Ràng buộc `ck_registration_legal_status`: `(((legal_status) = ANY (ARRAY['IN_EFFECT', 'DEREGISTERED', 'CANCELLED', 'RESTORED'])))`
- Chỉ mục `ix_registration_center`: `(center_code, legal_status, first_registered_at)`
- Chỉ mục `ix_registration_pin`: `(pin_code)`

<a id="bpbd-asset-index"></a>

##### `bpbd.asset_index`

Bảng phẳng tra cứu công khai. Dẫn xuất - dựng lại được hoàn toàn từ registration + dossier_version.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `registration_id` | uuid | x |  | Đăng ký chứa tài sản này. |
| 3 | `registration_no` | varchar(50) | x |  | Lặp lại từ bpbd.registration để tra cứu không phải JOIN. Chấp nhận trùng dữ liệu, đây là bảng đọc. |
| 4 | `center_code` | varchar(20) | x |  | [DM_08] Trung tâm đã tiếp nhận đăng ký. |
| 5 | `asset_type` | varchar(30) | x |  | Loại tài sản - quyết định cột định danh nào có giá trị. |
| 6 | `chassis_no` | varchar(50) |  |  | Số khung - định danh chính của phương tiện giao thông. |
| 7 | `engine_no` | varchar(50) |  |  | Số máy. |
| 8 | `plate_no` | varchar(50) |  |  | Biển số xe. |
| 9 | `vehicle_registration_no` | varchar(50) |  |  | Số giấy đăng ký phương tiện. |
| 10 | `party_names` | varchar(1000) |  |  | Tên các Bên bảo đảm gộp lại, ĐÃ BỎ DẤU và viết thường. Tra cứu tên tiếng Việt phải khớp được cả khi người tìm không gõ dấu. |
| 11 | `party_id_numbers` | text |  |  | Số giấy tờ của các Bên bảo đảm gộp lại, ngăn bằng dấu cách. Dùng cho đối chiếu chính xác, không dùng tìm gần đúng. |
| 12 | `is_active` | boolean | x | true | FALSE khi Số đăng ký bị xóa/hủy. Không xóa dòng: tra cứu vẫn phải trả về kèm nhãn trạng thái. |
| 13 | `first_registered_at` | timestamptz | x |  | Lần đầu tài sản này vào chỉ mục - dùng để biết đăng ký nào có trước. |

- Cột kỹ thuật: `created_at`
- Khóa chính: `(id)`
- Khóa ngoại `asset_index_registration_id_fkey`: `(registration_id)` → [`bpbd.registration`](#bpbd-registration) `(id)`
- Chỉ mục `ix_asset_index_chassis`: `(upper((chassis_no)))`
- Chỉ mục `ix_asset_index_party_trgm`: `(party_names gin_trgm_ops)` `WHERE is_active`
- Chỉ mục `ix_asset_index_plate`: `(upper((plate_no)))`
- Chỉ mục `ix_asset_index_registration`: `(registration_id)`
- Chỉ mục `ix_asset_index_registration_no`: `(registration_no)`
- Chỉ mục `ix_asset_index_vehicle_reg`: `(upper((vehicle_registration_no)))`

<a id="bpbd-screening-sample"></a>

##### `bpbd.screening_sample`

Dữ liệu GIẢ LẬP cho bốn lớp sàng lọc trước khi gửi hồ sơ (UC024 chức năng 8 TH2-TH5)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  |  |
| 2 | `source` | varchar(20) | x |  | Nguồn đối chiếu: THA (thi hành án), VSDC (lưu ký chứng khoán), C08 (đăng ký xe), JURISDICTION (ngoài thẩm quyền Bộ Tư pháp) |
| 3 | `key_type` | varchar(20) | x |  | Loại khóa tra: ID_NO (số giấy tờ), CHASSIS (số khung), SECURITIES (mã chứng khoán), ASSET_TYPE (mã loại tài sản) |
| 4 | `key_value` | varchar(100) | x |  | Giá trị khóa tra, so khớp KHÔNG phân biệt hoa thường |
| 5 | `owner_id_no` | varchar(50) |  |  | Riêng C08: số giấy tờ chủ xe theo dữ liệu đăng ký; khác với Bên bảo đảm là cảnh báo không chính chủ |
| 6 | `note` | varchar(255) |  |  |  |

- Cột kỹ thuật: `created_at`
- Khóa chính: `(id)`
- Duy nhất `uq_screening_sample`: `(source, key_type, key_value)`
- Ràng buộc `ck_screening_key_type`: `(((key_type) = ANY (ARRAY['ID_NO', 'CHASSIS', 'SECURITIES', 'ASSET_TYPE'])))`
- Ràng buộc `ck_screening_source`: `(((source) = ANY (ARRAY['THA', 'VSDC', 'C08', 'JURISDICTION'])))`

#### 3.1.2. Tiếp nhận hồ sơ - `DKGD_TIEP_NHAN`

Tiếp nhận hồ sơ giấy tại quầy.

| Bảng | Mô tả |
|---|---|
| [`bpbd.paper_intake`](#bpbd-paper-intake) | Phần hành chính của hồ sơ nộp giấy - UCPS012. Dữ liệu nghiệp vụ chi tiết nhập sau ở UCPS014. |
| [`bpbd.intake_document`](#bpbd-intake-document) | Danh mục tài liệu gửi kèm hồ sơ giấy. Tối đa 10 dòng/hồ sơ, chặn ở tầng service. |

<a id="bpbd-paper-intake"></a>

##### `bpbd.paper_intake`

Phần hành chính của hồ sơ nộp giấy - UCPS012. Dữ liệu nghiệp vụ chi tiết nhập sau ở UCPS014.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `dossier_id` 🔑 | uuid | x |  | bpbd.dossier sinh ra từ phiếu này. Một phiếu giấy luôn ứng đúng một hồ sơ. |
| 2 | `receipt_channel` | varchar(20) | x |  | Đường hồ sơ tới cơ quan: COUNTER (tại quầy) \| POST \| FAX \| EMAIL. |
| 3 | `received_at` | timestamptz | x |  | Thời điểm tiếp nhận - mốc tính hạn xử lý, KHÔNG phải thời điểm tạo bản ghi. |
| 4 | `paper_form_no` | varchar(50) |  |  | Số đơn ghi trên tờ giấy khách mang tới, không bắt buộc. Có nhập thì không trùng trong cùng trung tâm và năm tiếp nhận. |
| 5 | `receipt_year` | integer | x |  | Tách khỏi received_at để khóa duy nhất số đơn giấy chạy được trên index thường. |
| 6 | `center_code` | varchar(20) | x |  | [DM_08] Trung tâm đăng ký đã nhận hồ sơ. |
| 7 | `receiver_account_id` | uuid | x |  | admin.account.id của cán bộ tiếp nhận. |
| 8 | `note` | varchar(1000) |  |  | Ghi chú của cán bộ tiếp nhận. |
| 9 | `customer_kind` | varchar(20) | x |  | ONLINE_ACCOUNT = tra ra từ tài khoản trực tuyến (dossier.customer_account_id có giá trị); WALK_IN = khách vãng lai. |
| 10 | `requester_name` | varchar(255) | x |  | Người YÊU CẦU đăng ký - người đứng tên trên hồ sơ. |
| 11 | `requester_phone` | varchar(20) | x |  | Điện thoại người yêu cầu. |
| 12 | `requester_email` | varchar(255) |  |  | Email người yêu cầu - nơi gửi biên nhận và kết quả. |
| 13 | `submitter_name` | varchar(255) |  |  | Họ tên người nộp hồ sơ; không bắt buộc (SRS 02/10 Khối 03). |
| 14 | `submitter_id_no` | varchar(20) |  |  | CCCD/Số định danh người nộp; không bắt buộc, kiểm định dạng khi có nhập. |
| 15 | `submitter_phone` | varchar(20) |  |  | Số điện thoại người nộp; không bắt buộc, kiểm định dạng khi có nhập. |
| 16 | `submitter_email` | varchar(255) |  |  | Email người nộp. |
| 17 | `submitter_relation` | varchar(30) |  |  | Quan hệ của người nộp với người yêu cầu (bản thân, được ủy quyền...). |
| 18 | `request_type` | varchar(50) | x |  | Loại yêu cầu: đăng ký lần đầu, thay đổi, xóa, cung cấp bản sao, thông báo xử lý tài sản. |
| 19 | `copy_count` | integer |  |  | Số bản sao đề nghị cấp - nhân với đơn giá ra mức phí. Chỉ dùng với yêu cầu cấp bản sao. |
| 20 | `exemption_reason` | varchar(255) |  |  | Lý do miễn phí. Có giá trị thì khoản phải thu được lập ở trạng thái Miễn phí. |
| 21 | `delivery_method` | varchar(30) | x |  | Cách trả kết quả: nhận tại quầy, qua bưu điện, hoặc qua email. |
| 22 | `delivery_address` | varchar(1000) |  |  | Địa chỉ nhận kết quả khi trả qua bưu điện. |
| 23 | `delivery_email` | varchar(255) |  |  | Email nhận kết quả khi trả điện tử. |
| 24 | `qr_payload` | varchar(100) | x |  | Nội dung mã QR in trên biên nhận - cán bộ kế toán quét để mở nhanh khoản phải thu. |
| 25 | `requester_country_code` | varchar(10) |  | 'VN' | Quốc gia của người yêu cầu, mã theo danh mục quốc gia (mặc định VN) |
| 26 | `requester_province_code` | varchar(20) |  |  | Mã tỉnh/thành phố của người yêu cầu, tham chiếu admin.admin_unit |
| 27 | `requester_ward_code` | varchar(20) |  |  | Mã phường/xã của người yêu cầu, tham chiếu admin.admin_unit |
| 28 | `requester_address` | varchar(500) |  |  | Địa chỉ chi tiết: số nhà, tên đường/phố, thôn/xóm của người yêu cầu |
| 29 | `is_fee_exempt` | boolean | x | false | Tích "Miễn lệ phí" lúc tiếp nhận: khoản phải thu Miễn phí 0 VNĐ, hồ sơ đi thẳng Chờ giải quyết (chốt 03/10). |
| 30 | `copy_kind` | varchar(20) |  |  | Loại cung cấp bản sao, chỉ có ở Yêu cầu cung cấp bản sao [DM_04_04]: ELECTRONIC \| PAPER. |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(dossier_id)`
- Khóa ngoại `paper_intake_dossier_id_fkey`: `(dossier_id)` → [`bpbd.dossier`](#bpbd-dossier) `(id)`
- Ràng buộc `ck_intake_channel`: `(((receipt_channel) = ANY (ARRAY['COUNTER', 'POST', 'FAX', 'EMAIL'])))`
- Ràng buộc `ck_intake_copy`: `(((copy_count IS NULL) OR (copy_count >= 1)))`
- Ràng buộc `ck_intake_copy_kind`: `(((copy_kind IS NULL) OR ((copy_kind) = ANY (ARRAY['ELECTRONIC', 'PAPER']))))`
- Ràng buộc `ck_intake_customer`: `(((customer_kind) = ANY (ARRAY['ONLINE_ACCOUNT', 'WALK_IN'])))`
- Ràng buộc `ck_intake_delivery`: `(((delivery_method) = ANY (ARRAY['COUNTER', 'POST', 'ELECTRONIC'])))`
- Ràng buộc `ck_intake_delivery_target`: `(((((delivery_method) <> 'POST') OR (delivery_address IS NOT NULL)) AND (((delivery_method) <> 'ELECTRONIC') OR (delivery_email IS NOT NULL))))`
- Ràng buộc `ck_intake_relation`: `(((submitter_relation IS NULL) OR ((submitter_relation) = ANY (ARRAY['REQUESTER', 'AUTHORIZED', 'ORG_STAFF', 'OTHER']))))`
- Chỉ mục `ix_intake_received_at`: `(received_at DESC)`
- Chỉ mục `ix_intake_receiver`: `(receiver_account_id)`
- Chỉ mục duy nhất `uq_intake_so_don_giay`: `((CASE WHEN (paper_form_no IS NOT NULL) THEN center_code END), (CASE WHEN (paper_form_no IS NOT NULL) THEN receipt_year END), (CASE WHEN (paper_form_no IS NOT NULL) THEN paper_form_no END))`

<a id="bpbd-intake-document"></a>

##### `bpbd.intake_document`

Danh mục tài liệu gửi kèm hồ sơ giấy. Tối đa 10 dòng/hồ sơ, chặn ở tầng service.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `dossier_id` | uuid | x |  | Hồ sơ chứa tài liệu đính kèm này. |
| 3 | `doc_name` | varchar(255) |  |  | Tên loại tài liệu, ví dụ "Hợp đồng bảo đảm". |
| 4 | `file_id` | uuid |  |  | admin.file_object chứa tệp thật. |
| 5 | `is_required` | boolean | x | false | Thành phần bắt buộc theo Loại yêu cầu - hiện nhãn "Bắt buộc" màu đỏ trên lưới. |
| 6 | `sort_order` | integer | x | 0 | Thứ tự tài liệu trong hồ sơ. |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `intake_document_dossier_id_fkey`: `(dossier_id)` → [`bpbd.dossier`](#bpbd-dossier) `(id)`
- Chỉ mục `ix_intake_doc_dossier`: `(dossier_id, sort_order)`

#### 3.1.3. Đăng ký thông báo xử lý tài sản - `KH_TB_XU_LY_TS`

Sinh khi hồ sơ thông báo lần đầu thu phí xong; tra ở màn Tra cứu hồ sơ.

| Bảng | Mô tả |
|---|---|
| [`bpbd.disposal_notice`](#bpbd-disposal-notice) | Thông báo xử lý tài sản bảo đảm - UC131. Sinh khi hồ sơ thông báo lần đầu thu phí xong. |

<a id="bpbd-disposal-notice"></a>

##### `bpbd.disposal_notice`

Thông báo xử lý tài sản bảo đảm - UC131. Sinh khi hồ sơ thông báo lần đầu thu phí xong.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `notice_no` | varchar(50) | x |  | Số thông báo xử lý tài sản bảo đảm, hệ thống tự sinh. |
| 3 | `pin_code` | varchar(20) |  |  | Chỉ có với thông báo cho tài sản CHƯA đăng ký BPBĐ. Sinh bằng SecureRandom, không ghi vào nhật ký. |
| 4 | `registration_id` | uuid |  |  | Số đăng ký gốc, NULL khi thông báo dựng cho tài sản chưa đăng ký biện pháp bảo đảm. |
| 5 | `center_code` | varchar(20) | x |  | [DM_08] Trung tâm đã tiếp nhận thông báo. |
| 6 | `legal_status` | varchar(30) | x |  | Hiệu lực pháp lý hiện thời của thông báo. |
| 7 | `current_version_id` | uuid | x |  | Phiên bản đang có hiệu lực - các phiên bản cũ vẫn còn để tra lịch sử. |
| 8 | `first_noticed_at` | timestamptz | x |  | Thời điểm thông báo lần đầu. |
| 9 | `last_changed_at` | timestamptz | x |  | Thời điểm thay đổi gần nhất. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `disposal_notice_registration_id_fkey`: `(registration_id)` → [`bpbd.registration`](#bpbd-registration) `(id)`
- Ràng buộc `ck_notice_legal_status`: `(((legal_status) = ANY (ARRAY['IN_EFFECT', 'DEREGISTERED', 'CANCELLED', 'RESTORED'])))`
- Ràng buộc `ck_notice_pin_source`: `((((registration_id IS NOT NULL) AND (pin_code IS NULL)) OR ((registration_id IS NULL) AND (pin_code IS NOT NULL))))`
- Chỉ mục `ix_notice_pin`: `(notice_no, pin_code)`
- Chỉ mục `ixf_disposal_notice_registration_id`: `(registration_id)`
- Chỉ mục duy nhất `uq_notice_no`: `((CASE WHEN (is_deleted = false) THEN notice_no END))`
- Chỉ mục duy nhất `uq_notice_registration_in_effect`: `((CASE WHEN ((is_deleted = false) AND ((legal_status) = 'IN_EFFECT') AND (registration_id IS NOT NULL)) THEN registration_id END))`

#### 3.1.4. Chỉnh lý thông tin/Hủy/Khôi phục đăng ký - `DKGD_CHINH_LY`

| Bảng | Mô tả |
|---|---|
| [`bpbd.correction_request`](#bpbd-correction-request) | Đề nghị chỉnh lý thông tin sai sót / hủy đăng ký / khôi phục hủy đăng ký - SRS 4.3.2.22, 4.3.2.23. |
| [`bpbd.correction_request_event`](#bpbd-correction-request-event) | Lịch sử xử lý đề nghị chỉnh lý/hủy/khôi phục; dòng REJECT/RETURN là lịch sử từ chối/trả lại (SRS 4.3.2.22 MH03). |
| [`bpbd.correction_request_file`](#bpbd-correction-request-file) | Tệp đính kèm đề nghị chỉnh lý/hủy/khôi phục (MH02 khối III). |
| [`bpbd.correction_request_signature`](#bpbd-correction-request-signature) | Vết ký số văn bản của đề nghị chỉnh lý/hủy/khôi phục; bất biến. is_simulated = true là ký mô phỏng, chưa có giá trị pháp lý. |

<a id="bpbd-correction-request"></a>

##### `bpbd.correction_request`

Đề nghị chỉnh lý thông tin sai sót / hủy đăng ký / khôi phục hủy đăng ký - SRS 4.3.2.22, 4.3.2.23.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  |  |
| 2 | `request_code` | varchar(50) | x |  | Mã đề nghị dạng ĐN-YYYY/STT, sổ BPBD/DE_NGHI_CLDK đếm theo năm. |
| 3 | `request_type` | varchar(30) | x |  | Loại đề nghị: CORRECTION chỉnh lý thông tin sai sót, CANCEL_FULL hủy toàn phần, CANCEL_PARTIAL hủy một phần, RESTORE khôi phục hủy đăng ký. |
| 4 | `status` | varchar(30) | x |  | Trạng thái: PENDING_APPROVAL chờ duyệt đề nghị, REJECTED bị từ chối đề nghị, PENDING_EXECUTION chờ thực hiện, PENDING_SIGNATURE chờ ký số, RETURNED bị trả lại, COMPLETED hoàn thành. |
| 5 | `center_code` | varchar(20) | x |  | Trung tâm đăng ký [DM_08] của cán bộ lập - phạm vi xem và xử lý. |
| 6 | `input_registration_no` | varchar(50) | x |  | Số người dùng nhập: Số đăng ký phiên bản sai sót / Số đăng ký lần đầu / Số đăng ký hủy. |
| 7 | `registration_id` | uuid |  |  | Hồ sơ đăng ký (Số đăng ký lần đầu) bị tác động - khóa của luật TH8. |
| 8 | `registration_no` | varchar(50) |  |  | Số đăng ký lần đầu, chụp lúc gửi để lọc. |
| 9 | `disposal_notice_id` | uuid |  |  | Thông báo xử lý tài sản khi chỉnh lý phiên bản thông báo. |
| 10 | `target_dossier_id` | uuid |  |  | Hồ sơ (phiên bản) bị chỉnh lý, hoặc phiên bản hoàn thành mới nhất của hồ sơ bị hủy. |
| 11 | `target_version_id` | uuid |  |  | Nội dung phiên bản lúc gửi đề nghị - khối IV Thông tin hồ sơ gốc đọc lại đúng bản này. |
| 12 | `target_registration_type` | varchar(30) |  |  | Loại đăng ký [DM_04] của phiên bản bị tác động. |
| 13 | `target_notice_kind` | varchar(20) |  |  | Loại thông báo xử lý tài sản (FIRST, CHANGE, DELETE) khi phiên bản là thông báo. |
| 14 | `cancel_request_id` | uuid |  |  | Khôi phục: đề nghị hủy đã hoàn thành đang được khôi phục. |
| 15 | `cancel_registration_no` | varchar(50) |  |  | Số đăng ký hủy - cấp khi đề nghị hủy ký số hoàn thành. |
| 16 | `customer_code` | varchar(50) |  |  | Mã khách hàng của người yêu cầu đăng ký, chụp lúc gửi. |
| 17 | `grantor_names` | varchar(2000) |  |  | Tên các bên bảo đảm nối bằng dấu chấm phẩy, chụp lúc gửi để lọc. |
| 18 | `secured_party_names` | varchar(2000) |  |  | Tên các bên nhận bảo đảm nối bằng dấu chấm phẩy, chụp lúc gửi để lọc. |
| 19 | `error_content` | varchar(4000) |  |  | Chỉnh lý: Nội dung sai sót. |
| 20 | `correction_content` | varchar(4000) |  |  | Chỉnh lý: Nội dung đề nghị chỉnh lý. |
| 21 | `reason` | varchar(4000) |  |  | Căn cứ và lý do sai sót / đề nghị hủy / đề nghị khôi phục. |
| 22 | `asset_keys` | jsonb |  |  | Danh sách khóa tài sản đề nghị hủy ("i", "i:V:j", "i:R:j" theo nội dung phiên bản). |
| 23 | `asset_total` | integer |  |  | Tổng số tài sản còn hiệu lực lúc lập đề nghị hủy. |
| 24 | `creator_account_id` | uuid | x |  | admin.account của cán bộ lập đề nghị. |
| 25 | `creator_name` | varchar(255) |  |  | Họ tên cán bộ lập đề nghị, chụp để lọc. |
| 26 | `sent_at` | timestamptz | x |  | Thời điểm gửi đề nghị hoặc trình ký gần nhất - cột Thời điểm gửi. |
| 27 | `approver_account_id` | uuid |  |  | admin.account của lãnh đạo phê duyệt đề nghị. |
| 28 | `approved_at` | timestamptz |  |  | Thời điểm phê duyệt đề nghị. |
| 29 | `assignee_account_id` | uuid |  |  | admin.account của người thực hiện được phân công. |
| 30 | `assignee_name` | varchar(255) |  |  | Họ tên người thực hiện, chụp để lọc Cán bộ xử lý. |
| 31 | `due_date` | date |  |  | Hạn hoàn thành - mặc định 03 ngày làm việc tính từ ngày duyệt. |
| 32 | `direction_note` | varchar(4000) |  |  | Ý kiến chỉ đạo khi duyệt. |
| 33 | `signer_account_id` | uuid |  |  | admin.account của lãnh đạo được trình ký. |
| 34 | `submitted_for_sign_at` | timestamptz |  |  | Thời điểm trình ký gần nhất. |
| 35 | `completed_at` | timestamptz |  |  | Thời điểm ký số hoàn thành. |
| 36 | `issued_registration_no` | varchar(50) |  |  | Số đăng ký phiên bản do đề nghị sinh ra khi ký số hoàn thành: Chỉnh lý -CLn, Khôi phục -KPn. Hủy dùng cancel_registration_no. |
| 37 | `pending_file_id` | uuid |  |  | PDF văn bản chờ ký, sinh và khóa lúc Người thực hiện bấm Xác nhận trình ký (admin.file_object, ID trần). |
| 38 | `signed_file_id` | uuid |  |  | PDF văn bản đã ký số (Văn bản xác nhận hủy / Quyết định khôi phục), có khi đề nghị Hoàn thành. |
| 39 | `sign_method` | varchar(20) |  |  | Hình thức ký số của lần ký thành công: USB Token hoặc BYPASS (ký giả lập); SIM và Ký số từ xa chỉ còn ở dữ liệu cũ. |
| 40 | `signed_at` | timestamptz |  |  | Thời điểm ký số thành công. |
| 41 | `corrected_content` | jsonb |  |  | Chỉnh lý thông tin: nội dung phiên bản SAU chỉnh lý do Người thực hiện cập nhật, kèm chỉ số dòng gốc của từng dòng (origins) để so sánh trước/sau. |
| 42 | `document_no` | varchar(50) |  |  | Số văn bản (Văn bản chỉnh lý / xác nhận hủy / quyết định khôi phục) cấp lúc Lãnh đạo ký số. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_correction_request_code`: `(request_code)`
- Khóa ngoại `fk_correction_request_cancel_request_id`: `(cancel_request_id)` → [`bpbd.correction_request`](#bpbd-correction-request) `(id)`
- Khóa ngoại `fk_correction_request_registration_id`: `(registration_id)` → [`bpbd.registration`](#bpbd-registration) `(id)`
- Ràng buộc `ck_correction_request_notice`: `(((target_notice_kind IS NULL) OR ((target_notice_kind) = ANY (ARRAY['FIRST', 'CHANGE', 'DELETE']))))`
- Ràng buộc `ck_correction_request_sign_method`: `(((sign_method IS NULL) OR ((sign_method) = ANY ((ARRAY['USB', 'SIM', 'REMOTE', 'BYPASS'])))))`
- Ràng buộc `ck_correction_request_status`: `(((status) = ANY (ARRAY['PENDING_APPROVAL', 'REJECTED', 'PENDING_EXECUTION', 'PENDING_SIGNATURE', 'RETURNED', 'COMPLETED'])))`
- Ràng buộc `ck_correction_request_type`: `(((request_type) = ANY (ARRAY['CORRECTION', 'CANCEL_FULL', 'CANCEL_PARTIAL', 'RESTORE'])))`
- Chỉ mục `ix_correction_request_center`: `(center_code, status, sent_at)`
- Chỉ mục `ix_correction_request_registration`: `(registration_id, status)`
- Chỉ mục `ix_correction_request_signer`: `(signer_account_id, status)`
- Chỉ mục `ixf_correction_request_cancel_request_id`: `(cancel_request_id)`
- Chỉ mục duy nhất `uq_correction_request_cancel_no`: `((CASE WHEN (cancel_registration_no IS NOT NULL) THEN cancel_registration_no END))`
- Chỉ mục duy nhất `uq_correction_request_issued_no`: `((CASE WHEN (issued_registration_no IS NOT NULL) THEN issued_registration_no END))`

<a id="bpbd-correction-request-event"></a>

##### `bpbd.correction_request_event`

Lịch sử xử lý đề nghị chỉnh lý/hủy/khôi phục; dòng REJECT/RETURN là lịch sử từ chối/trả lại (SRS 4.3.2.22 MH03).

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  |  |
| 2 | `request_id` | uuid | x |  |  |
| 3 | `event_type` | varchar(30) | x |  | Bước xử lý: SUBMIT, RESUBMIT, APPROVE, REJECT, SUBMIT_FOR_SIGN, RETURN, SIGN. |
| 4 | `from_status` | varchar(30) |  |  |  |
| 5 | `to_status` | varchar(30) | x |  |  |
| 6 | `actor_account_id` | uuid | x |  | admin.account của người thực hiện bước. |
| 7 | `actor_name` | varchar(255) |  |  | Họ tên người thực hiện bước, chụp tại thời điểm đó. |
| 8 | `occurred_at` | timestamptz | x |  | Thời điểm thực hiện bước. |
| 9 | `reason` | varchar(4000) |  |  | Lý do từ chối / lý do trả lại. |
| 10 | `resent_at` | timestamptz |  |  | Dòng từ chối/trả lại: thời điểm gửi lại / trình ký lại sau lần đó. |
| 11 | `file_id` | uuid |  |  | Dòng RETURN: PDF chờ ký bị trả lại, giữ lại làm vết (admin.file_object, ID trần). |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `fk_correction_request_event_request_id`: `(request_id)` → [`bpbd.correction_request`](#bpbd-correction-request) `(id)`
- Ràng buộc `ck_correction_request_event_type`: `(((event_type) = ANY (ARRAY['SUBMIT', 'RESUBMIT', 'APPROVE', 'REJECT', 'SUBMIT_FOR_SIGN', 'RETURN', 'SIGN'])))`
- Chỉ mục `ix_correction_request_event_request`: `(request_id, occurred_at)`

<a id="bpbd-correction-request-file"></a>

##### `bpbd.correction_request_file`

Tệp đính kèm đề nghị chỉnh lý/hủy/khôi phục (MH02 khối III).

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  |  |
| 2 | `request_id` | uuid | x |  |  |
| 3 | `file_id` | uuid | x |  | admin.file_object - ID trần, không khóa ngoại vì khác schema (B1). |
| 4 | `sort_order` | integer | x | 0 | Thứ tự hiển thị tệp. |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `fk_correction_request_file_request_id`: `(request_id)` → [`bpbd.correction_request`](#bpbd-correction-request) `(id)`
- Chỉ mục `ix_correction_request_file_request`: `(request_id)`

<a id="bpbd-correction-request-signature"></a>

##### `bpbd.correction_request_signature`

Vết ký số văn bản của đề nghị chỉnh lý/hủy/khôi phục; bất biến. is_simulated = true là ký mô phỏng, chưa có giá trị pháp lý.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính UUID v7. |
| 2 | `request_id` | uuid | x |  | Đề nghị được ký. |
| 3 | `file_id` | uuid |  |  | admin.file_object chứa văn bản đã ký. |
| 4 | `sign_method` | varchar(20) | x |  | Hình thức ký số: USB (USB Token), BYPASS (ký giả lập ở môi trường thử, is_simulated = true); SIM và REMOTE chỉ còn ở vết cũ. |
| 5 | `provider` | varchar(50) | x |  | Nhà cung cấp chứng thư số. |
| 6 | `serial_number` | varchar(100) | x |  | Số serial chứng thư số. |
| 7 | `subject` | varchar(255) |  |  | Chủ thể chứng thư số. |
| 8 | `signer_account_id` | uuid |  |  | admin.account của Lãnh đạo ký. |
| 9 | `signed_at` | timestamptz | x |  | Thời điểm ký. |
| 10 | `is_simulated` | boolean | x |  | true: không có chữ ký số thật nào được áp lên tệp. |
| 11 | `sign_item_id` | uuid |  |  | Văn bản trong phiên ký sinh ra vết này (admin.sign_item.id) - ID trần, khác schema; trống ở vết ký một bước cũ |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Khóa ngoại `correction_request_signature_request_id_fkey`: `(request_id)` → [`bpbd.correction_request`](#bpbd-correction-request) `(id)`
- Ràng buộc `ck_correction_request_signature_method`: `(((sign_method) = ANY ((ARRAY['USB', 'SIM', 'REMOTE', 'BYPASS']))))`
- Chỉ mục `ix_correction_request_signature_request`: `(request_id)`

#### 3.1.5. Lọc phiếu trùng lặp - `DKGD_LOC_TRUNG`

| Bảng | Mô tả |
|---|---|
| [`bpbd.duplicate_review`](#bpbd-duplicate-review) | Lịch sử rà soát nhóm phiếu đăng ký trùng lặp - [BR-DK-038], SRS 4.3.2.24. BẤT BIẾN: chỉ INSERT, nhóm phát sinh phiếu mới thì thêm dòng mới chứ không sửa dòng cũ. |

<a id="bpbd-duplicate-review"></a>

##### `bpbd.duplicate_review`

Lịch sử rà soát nhóm phiếu đăng ký trùng lặp - [BR-DK-038], SRS 4.3.2.24. BẤT BIẾN: chỉ INSERT, nhóm phát sinh phiếu mới thì thêm dòng mới chứ không sửa dòng cũ.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  |  |
| 2 | `group_key` | varchar(64) | x |  | Khóa nhóm lúc rà soát: băm SHA-256 các đặc điểm trùng. Chỉ để tra nhanh và hiện lên URL, việc nhận lại nhóm dựa vào member_tokens. |
| 3 | `asset_kind` | varchar(20) | x |  | Loại tài sản của nhóm: VEHICLE (phương tiện có số khung), REGISTERED (tàu cá, thủy nội địa, đường sắt), WAREHOUSE (kho hàng). |
| 4 | `duplicate_features` | varchar(1000) |  |  | Đặc điểm trùng đã chụp, đọc được, ví dụ "Số khung: RLGBF3FK7MN012345; Biển số: 30H-123.45". |
| 5 | `member_tokens` | jsonb | x |  | Mảng các đặc điểm chuẩn hóa dùng nhận lại nhóm, dạng "CH:RLGBF3FK7MN012345" (tiền tố CH số khung, EN số máy, PL biển số, RG số đăng ký + cơ quan cấp, WH địa chỉ kho + số hiệu kho). |
| 6 | `member_dossier_ids` | jsonb | x |  | Mảng id bpbd.dossier của các phiếu thuộc nhóm tại thời điểm rà soát. Phiếu mới ngoài danh sách này làm nhóm về "Chưa rà soát". |
| 7 | `registration_nos` | varchar(2000) | x |  | Danh sách Số đăng ký của nhóm lúc rà soát, ngăn bằng dấu phẩy. |
| 8 | `review_note` | varchar(1000) | x |  | Ghi chú rà soát - bắt buộc. |
| 9 | `reviewer_account_id` | uuid | x |  | admin.account của người rà soát. ID trần, không khóa ngoại vì khác schema (quy tắc B1). |
| 10 | `reviewer_name` | varchar(255) |  |  | Họ tên người rà soát, chụp lúc rà soát để hiện tooltip mà không phải tra tài khoản. |
| 11 | `reviewed_at` | timestamptz | x |  | Thời điểm rà soát. |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_duplicate_review_kind`: `(((asset_kind) = ANY (ARRAY['VEHICLE', 'REGISTERED', 'WAREHOUSE'])))`
- Ràng buộc `ck_duplicate_review_members`: `((jsonb_typeof(member_dossier_ids) = 'array'))`
- Ràng buộc `ck_duplicate_review_tokens`: `((jsonb_typeof(member_tokens) = 'array'))`
- Chỉ mục `ix_duplicate_review_group`: `(group_key, reviewed_at DESC)`
- Chỉ mục `ix_duplicate_review_time`: `(reviewed_at DESC)`

#### 3.1.6. Quản lý cấp mã số sử dụng CSDL - `DKGD_MA_CSDL`

| Bảng | Mô tả |
|---|---|
| [`bpbd.db_access_request`](#bpbd-db-access-request) | Yêu cầu cấp mã số sử dụng CSDL - SRS 4.1.12 |
| [`bpbd.db_access_request_history`](#bpbd-db-access-request-history) | Lịch sử xử lý yêu cầu cấp mã số sử dụng CSDL - SRS 4.3.2.15.8 khối IV |

<a id="bpbd-db-access-request"></a>

##### `bpbd.db_access_request`

Yêu cầu cấp mã số sử dụng CSDL - SRS 4.1.12

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `request_no` | varchar(30) | x |  | Mã yêu cầu dạng RQ-YYYYMMDD-XXXX, sinh lúc lập. |
| 3 | `account_id` | uuid |  |  | NULL với mã một lần mua bởi khách vãng lai - đặc tả 4.1.12.5 cho phép không đăng nhập. |
| 4 | `access_code` | varchar(20) | x |  | TX-XXXXXX thường xuyên, 1L-XXXXXX một lần |
| 5 | `subject_type` | varchar(30) | x |  | [DM_37] Loại đối tượng đề nghị: cá nhân, tổ chức, cơ quan có thẩm quyền. |
| 6 | `code_type` | varchar(30) | x |  | [DM_38] Loại mã: thường xuyên, một lần, hay mã cơ quan. |
| 7 | `requester_name` | varchar(255) | x |  | Tên đối tượng đề nghị cấp mã. |
| 8 | `id_doc_no` | varchar(50) |  |  | Số CCCD của cá nhân hoặc mã số thuế của tổ chức - dùng để chặn cấp mã thứ hai [BR-DK-027]. |
| 9 | `email` | varchar(255) |  |  | Email nhận thông báo cấp mã. |
| 10 | `phone` | varchar(20) |  |  | Điện thoại liên hệ. |
| 11 | `address` | varchar(500) |  |  | Địa chỉ liên hệ. |
| 12 | `beneficiary_code` | varchar(20) | x |  | [DM_08] Trung tâm thụ hưởng khoản phí này. |
| 13 | `payment_method` | varchar(30) | x |  | [DM_40] Hình thức thanh toán. Cơ quan có thẩm quyền bị khóa cứng ở Miễn phí. |
| 14 | `amount` | numeric(18,0) | x |  | Mức phí, đơn vị đồng. Lập từ 01/07 thì mã thường xuyên chỉ thu một nửa. |
| 15 | `status` | varchar(30) | x |  | DRAFT \| PENDING_PAYMENT \| ACTIVE \| LOCKED \| USED \| EXPIRED \| REJECTED \| CANCELLED. |
| 16 | `issued_at` | timestamptz |  |  | Thời điểm mã bắt đầu dùng được. NULL khi còn nháp hoặc chờ tiền. |
| 17 | `expires_at` | date |  |  | Ngày 31/12 của năm cấp với mã thường xuyên; NULL với mã một lần (hết hiệu lực khi dùng). |
| 18 | `used_at` | timestamptz |  |  | Thời điểm mã một lần được tiêu. Mã thường xuyên luôn NULL dù đã tra nhiều lượt. |
| 19 | `reject_reason` | varchar(2000) |  |  | Lý do từ chối - MH04. Lưới MH01 hiện tooltip từ cột này. |
| 20 | `payment_note` | varchar(500) |  |  | Ghi chú thanh toán cán bộ nhập lúc lập yêu cầu. |
| 21 | `receipt_no` | varchar(50) |  |  | Số biên lai/mã giao dịch đã đối soát. Trùng là chặn - [BR-DK-028]. |
| 22 | `transaction_date` | date |  |  | Ngày giao dịch trên chứng từ đã đối soát. |
| 23 | `proof_file_id` | uuid |  |  | admin.file_object chứa tệp chứng từ thanh toán. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_dbreq_amount`: `((amount >= (0)))`
- Ràng buộc `ck_dbreq_status`: `(((status) = ANY (ARRAY['DRAFT', 'PENDING_PAYMENT', 'ACTIVE', 'LOCKED', 'USED', 'EXPIRED', 'REJECTED', 'CANCELLED'])))`
- Chỉ mục `ix_dbreq_account`: `(account_id)`
- Chỉ mục duy nhất `uq_dbreq_access_code`: `((CASE WHEN (is_deleted = false) THEN access_code END))`
- Chỉ mục duy nhất `uq_dbreq_cho_thanh_toan`: `((CASE WHEN ((is_deleted = false) AND ((status) = 'PENDING_PAYMENT')) THEN account_id END), (CASE WHEN ((is_deleted = false) AND ((status) = 'PENDING_PAYMENT')) THEN code_type END))`
- Chỉ mục duy nhất `uq_dbreq_receipt_no`: `((CASE WHEN ((is_deleted = false) AND (receipt_no IS NOT NULL)) THEN upper((receipt_no)) END))`
- Chỉ mục duy nhất `uq_dbreq_request_no`: `((CASE WHEN (is_deleted = false) THEN request_no END))`

<a id="bpbd-db-access-request-history"></a>

##### `bpbd.db_access_request_history`

Lịch sử xử lý yêu cầu cấp mã số sử dụng CSDL - SRS 4.3.2.15.8 khối IV

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `request_id` | uuid | x |  | Yêu cầu cấp mã số CSDL ứng với dòng lịch sử này. |
| 3 | `action` | varchar(30) | x |  | CREATE \| ACTIVATE \| REJECT \| RENEW \| LOCK \| UNLOCK. |
| 4 | `note` | varchar(2000) |  |  | Lý do hoặc ghi chú của thao tác. |
| 5 | `performed_by` | varchar(255) | x |  | Tên cán bộ thực hiện, hoặc "Khách hàng" với yêu cầu gửi trực tuyến. |
| 6 | `performed_at` | timestamptz | x | now() | Thời điểm thực hiện. Màn chi tiết xếp giảm dần theo cột này. |

- Khóa chính: `(id)`
- Khóa ngoại `db_access_request_history_request_id_fkey`: `(request_id)` → [`bpbd.db_access_request`](#bpbd-db-access-request) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_dbreq_hist_action`: `(((action) = ANY (ARRAY['CREATE', 'ACTIVATE', 'REJECT', 'RENEW', 'LOCK', 'UNLOCK'])))`
- Chỉ mục `ix_dbreq_hist_request`: `(request_id, performed_at DESC)`

#### 3.1.7. Quản lý Biểu phí - `QTHT_BIEU_PHI`

Menu: Quản lý phí.

| Bảng | Mô tả |
|---|---|
| [`bpbd.fee_schedule`](#bpbd-fee-schedule) | Biểu phí dịch vụ công - UC559. |

<a id="bpbd-fee-schedule"></a>

##### `bpbd.fee_schedule`

Biểu phí dịch vụ công - UC559.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `code` | varchar(50) | x |  | Mã biểu phí. |
| 3 | `service_type` | varchar(50) | x |  | Loại dịch vụ biểu phí này áp cho, ví dụ DM_38_01. Tra biểu phí đi theo cột này. |
| 4 | `name_vi` | varchar(255) | x |  | Tên biểu phí tiếng Việt. |
| 5 | `name_en` | varchar(255) |  |  | Tên biểu phí tiếng Anh. |
| 6 | `amount` | numeric(18,0) | x |  | VNĐ, không có phần lẻ (quy ước _amount). |
| 7 | `effective_date` | date | x |  | Ngày bắt đầu áp dụng. Đổi mức phí là thêm bản ghi mới, không sửa đè. |
| 8 | `status` | varchar(20) | x | 'DRAFT' | ACTIVE là đang thu theo mức này. Đưa bản mới vào áp dụng sẽ hạ bản cũ xuống. |
| 9 | `description` | varchar(500) |  |  | Căn cứ pháp lý hoặc ghi chú về mức phí. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_fee_amount`: `((amount >= (0)))`
- Ràng buộc `ck_fee_code`: `(((code) ~ '^[A-Z0-9-]+$'))`
- Ràng buộc `ck_fee_status`: `(((status) = ANY (ARRAY['DRAFT', 'ACTIVE', 'EXPIRED'])))`
- Chỉ mục `ix_fee_service_type`: `(service_type, effective_date DESC)`
- Chỉ mục duy nhất `uq_fee_ma_dang_ap_dung`: `((CASE WHEN (((status) = 'ACTIVE') AND (is_deleted = false)) THEN code END))`

#### 3.1.8. Quản lý thu phí/hoàn phí - `QLP_THU_PHI`

Menu: Quản lý phí.

| Bảng | Mô tả |
|---|---|
| [`bpbd.receivable`](#bpbd-receivable) | Khoản phải thu của hồ sơ giấy - tạo cùng giao dịch tiếp nhận (UCPS012), xử lý ở UCPS013. |
| [`bpbd.fee_collection`](#bpbd-fee-collection) | Lượt xác nhận thu phí hồ sơ giấy và biên lai phát hành - UCPS013 MH03/MH04. Chỉ INSERT. |
| [`bpbd.fee_refund`](#bpbd-fee-refund) | Khoản phải hoàn phí khi hồ sơ giấy đã thu phí bị từ chối - UCPS013 MH05/MH06. |

<a id="bpbd-receivable"></a>

##### `bpbd.receivable`

Khoản phải thu của hồ sơ giấy - tạo cùng giao dịch tiếp nhận (UCPS012), xử lý ở UCPS013.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `dossier_id` | uuid | x |  | Hồ sơ phát sinh khoản phải thu. |
| 3 | `fee_schedule_id` | uuid |  |  | Dòng biểu phí đã tra lúc lập khoản thu. Giữ lại để truy nguyên, KHÔNG dùng để tính lại tiền. |
| 4 | `fee_code` | varchar(50) | x |  | Chép từ biểu phí lúc tiếp nhận. Biểu phí sửa về sau không hồi tố vào hồ sơ đã nhận. |
| 5 | `fee_name` | varchar(255) | x |  | Tên biểu phí, CHÉP LẠI lúc lập - biểu phí đổi về sau không được làm đổi khoản đã lập. |
| 6 | `quantity` | integer | x | 1 | Số lượng, ví dụ số bản sao đề nghị cấp. |
| 7 | `unit_amount` | numeric(18,0) | x |  | Đơn giá tại thời điểm lập, cũng chép lại. |
| 8 | `amount` | numeric(18,0) | x |  | unit_amount * quantity, chốt tại thời điểm tiếp nhận. |
| 9 | `status` | varchar(20) | x | 'UNPAID' | UNPAID (chờ thu) \| PAID (đã thu) \| EXEMPT (miễn phí). |
| 10 | `exemption_reason` | varchar(255) |  |  | Lý do miễn phí, bắt buộc khi status là EXEMPT. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `receivable_fee_schedule_id_fkey`: `(fee_schedule_id)` → [`bpbd.fee_schedule`](#bpbd-fee-schedule) `(id)`
- Ràng buộc `ck_receivable_amount`: `(((amount >= (0)) AND (unit_amount >= (0))))`
- Ràng buộc `ck_receivable_qty`: `((quantity >= 1))`
- Ràng buộc `ck_receivable_status`: `(((status) = ANY (ARRAY['UNPAID', 'PAID', 'EXEMPT'])))`
- Chỉ mục `ix_receivable_status`: `(status)`
- Chỉ mục `ixf_receivable_fee_schedule_id`: `(fee_schedule_id)`
- Chỉ mục duy nhất `uq_receivable_dossier`: `((CASE WHEN (is_deleted = false) THEN dossier_id END))`

<a id="bpbd-fee-collection"></a>

##### `bpbd.fee_collection`

Lượt xác nhận thu phí hồ sơ giấy và biên lai phát hành - UCPS013 MH03/MH04. Chỉ INSERT.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính UUIDv7. |
| 2 | `receivable_id` | uuid | x |  | Khoản phải thu được xác nhận. |
| 3 | `dossier_id` | uuid | x |  | Hồ sơ (bpbd.dossier) - ID trần, không đặt khóa ngoại. |
| 4 | `center_code` | varchar(20) | x |  | Trung tâm thu phí [DM_08] - phạm vi xem của cán bộ và sổ số biên lai. |
| 5 | `dossier_code` | varchar(50) | x |  | Mã hồ sơ chụp lúc thu. |
| 6 | `paper_form_no` | varchar(50) |  |  | Số đơn giấy chụp lúc thu. |
| 7 | `payer_name` | varchar(255) | x |  | Người nộp phí in trên biên lai (Người yêu cầu). |
| 8 | `payer_id_no` | varchar(50) |  |  | Mã số thuế/CCCD của người nộp phí in trên biên lai. |
| 9 | `payer_address` | varchar(1000) |  |  | Địa chỉ người nộp phí in trên biên lai. |
| 10 | `method` | varchar(20) | x |  | CASH tiền mặt \| TRANSFER chuyển khoản \| EXEMPT miễn phí. |
| 11 | `amount_due` | numeric(18,0) | x |  | Số tiền phải thu tại thời điểm xác nhận (VNĐ). |
| 12 | `amount_collected` | numeric(18,0) | x |  | Số tiền đã thu (VNĐ); 0 với miễn phí. |
| 13 | `cash_tendered` | numeric(18,0) |  |  | Tiền mặt: số tiền khách nộp. |
| 14 | `change_amount` | numeric(18,0) |  |  | Tiền mặt: số tiền trả lại khách. |
| 15 | `note` | varchar(255) |  |  | Tiền mặt: ghi chú hoặc số biên lai giấy. |
| 16 | `credit_source` | varchar(30) |  |  | Chuyển khoản: nguồn xác nhận ghi Có. |
| 17 | `beneficiary_account_no` | varchar(50) |  |  | Chuyển khoản: số tài khoản thụ hưởng của đơn vị (UC558). |
| 18 | `beneficiary_name` | varchar(255) |  |  | Chuyển khoản: chủ tài khoản - ngân hàng thụ hưởng. |
| 19 | `transfer_ref` | varchar(100) |  |  | Chuyển khoản: mã tham chiếu/số bút toán trên sao kê. |
| 20 | `credit_date` | date |  |  | Chuyển khoản: ngày ghi Có. |
| 21 | `credit_amount` | numeric(18,0) |  |  | Chuyển khoản: số tiền ghi Có (VNĐ). |
| 22 | `transfer_content` | varchar(500) |  |  | Chuyển khoản: nội dung chuyển khoản trên sao kê. |
| 23 | `sender_name` | varchar(255) |  |  | Chuyển khoản: tên người chuyển theo sao kê. |
| 24 | `sender_account_no` | varchar(50) |  |  | Chuyển khoản: số tài khoản chuyển. |
| 25 | `sender_bank` | varchar(255) |  |  | Chuyển khoản: ngân hàng chuyển tiền. |
| 26 | `exempt_reason` | varchar(20) |  |  | Miễn phí: PRIORITY đối tượng ưu tiên \| LEGAL theo quy định pháp luật \| OTHER khác. |
| 27 | `exempt_basis` | varchar(500) |  |  | Miễn phí: văn bản/căn cứ miễn phí. |
| 28 | `proof_file_id` | uuid |  |  | Tệp sao kê/chứng từ hoặc căn cứ miễn phí (admin.file_object). |
| 29 | `receipt_symbol` | varchar(20) | x |  | Ký hiệu biên lai: BLĐT/[năm] đã thu, MPĐT/[năm] miễn phí. |
| 30 | `receipt_no` | varchar(50) | x |  | Số biên lai/chứng từ do hệ thống sinh, duy nhất. |
| 31 | `collected_at` | timestamptz | x | now() | Thời điểm xác nhận thu - ngày in trên biên lai. |
| 32 | `collector_account_id` | uuid | x |  | Cán bộ kế toán xác nhận (admin.account). |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `fee_collection_receivable_id_fkey`: `(receivable_id)` → [`bpbd.receivable`](#bpbd-receivable) `(id)`
- Ràng buộc `ck_fee_collection_amount`: `(((amount_due >= (0)) AND (amount_collected >= (0))))`
- Ràng buộc `ck_fee_collection_cash`: `((((method) <> 'CASH') OR ((cash_tendered IS NOT NULL) AND (cash_tendered >= amount_due))))`
- Ràng buộc `ck_fee_collection_exempt`: `(((exempt_reason IS NULL) OR ((exempt_reason) = ANY (ARRAY['PRIORITY', 'LEGAL', 'OTHER']))))`
- Ràng buộc `ck_fee_collection_free`: `((((method) <> 'EXEMPT') OR ((exempt_reason IS NOT NULL) AND (amount_collected = (0)))))`
- Ràng buộc `ck_fee_collection_method`: `(((method) = ANY (ARRAY['CASH', 'TRANSFER', 'EXEMPT'])))`
- Ràng buộc `ck_fee_collection_source`: `(((credit_source IS NULL) OR ((credit_source) = ANY (ARRAY['BANK_STATEMENT', 'CREDIT_ADVICE', 'CUSTOMER_PROOF']))))`
- Ràng buộc `ck_fee_collection_transfer`: `((((method) <> 'TRANSFER') OR ((transfer_ref IS NOT NULL) AND (beneficiary_account_no IS NOT NULL) AND (credit_amount IS NOT NULL) AND (credit_amount >= amount_due) AND (credit_date IS NOT NULL))))`
- Chỉ mục `ix_fee_collection_dossier`: `(dossier_id)`
- Chỉ mục duy nhất `uq_fee_collection_receipt_no`: `(receipt_no)`
- Chỉ mục duy nhất `uq_fee_collection_receivable`: `(receivable_id)`
- Chỉ mục duy nhất `uq_fee_collection_transfer`: `((CASE WHEN ((method) = 'TRANSFER') THEN beneficiary_account_no END), (CASE WHEN ((method) = 'TRANSFER') THEN transfer_ref END))`

<a id="bpbd-fee-refund"></a>

##### `bpbd.fee_refund`

Khoản phải hoàn phí khi hồ sơ giấy đã thu phí bị từ chối - UCPS013 MH05/MH06.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính UUIDv7. |
| 2 | `receivable_id` | uuid | x |  | Khoản phải thu gốc. |
| 3 | `collection_id` | uuid | x |  | Lượt thu/biên lai gốc phải hoàn. |
| 4 | `dossier_id` | uuid | x |  | Hồ sơ (bpbd.dossier) - ID trần, không đặt khóa ngoại. |
| 5 | `center_code` | varchar(20) | x |  | Trung tâm [DM_08] - phạm vi xem của cán bộ. |
| 6 | `dossier_code` | varchar(50) | x |  | Mã hồ sơ chụp từ biên lai gốc. |
| 7 | `paper_form_no` | varchar(50) |  |  | Số đơn giấy chụp từ biên lai gốc. |
| 8 | `requester_name` | varchar(255) | x |  | Người yêu cầu (người nộp phí ban đầu). |
| 9 | `origin_receipt_no` | varchar(50) | x |  | Mã khoản thu gốc - số biên lai thu phí ban đầu. |
| 10 | `reason` | varchar(1000) | x |  | Lý do phát sinh hoàn phí - lấy theo lý do từ chối hồ sơ. |
| 11 | `amount_due` | numeric(18,0) | x |  | Số tiền phải hoàn (VNĐ) = số tiền đã thu. |
| 12 | `status` | varchar(20) | x | 'PENDING' | PENDING chờ hoàn phí \| NEED_DOCS cần bổ sung chứng từ \| REFUNDED đã hoàn. |
| 13 | `method` | varchar(20) |  |  | Hình thức hoàn: CASH tiền mặt \| TRANSFER chuyển khoản. |
| 14 | `receiver_name` | varchar(255) |  |  | Người được hoàn phí. |
| 15 | `amount_refunded` | numeric(18,0) |  |  | Số tiền hoàn thực tế (VNĐ), không lớn hơn số tiền phải hoàn. |
| 16 | `bank_info` | varchar(1000) |  |  | Thông tin nhận chuyển khoản: số tài khoản, ngân hàng, chủ tài khoản. |
| 17 | `voucher_no` | varchar(100) |  |  | Số chứng từ hoàn phí: phiếu chi/chứng từ kế toán/bút toán. |
| 18 | `refund_date` | date |  |  | Ngày hoàn phí. |
| 19 | `note` | varchar(1000) |  |  | Ghi chú; bắt buộc nêu lý do khi điều chỉnh người được hoàn phí. |
| 20 | `proof_file_ids` | jsonb | x | '[]' | Mảng ID tệp chứng từ hoàn phí (admin.file_object). |
| 21 | `refunded_at` | timestamptz |  |  | Thời điểm xác nhận hoàn phí. |
| 22 | `processor_account_id` | uuid |  |  | Cán bộ kế toán xử lý gần nhất (admin.account). |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `fee_refund_collection_id_fkey`: `(collection_id)` → [`bpbd.fee_collection`](#bpbd-fee-collection) `(id)`
- Khóa ngoại `fee_refund_receivable_id_fkey`: `(receivable_id)` → [`bpbd.receivable`](#bpbd-receivable) `(id)`
- Ràng buộc `ck_fee_refund_amount`: `(((amount_due > (0)) AND ((amount_refunded IS NULL) OR ((amount_refunded >= (0)) AND (amount_refunded <= amount_due)))))`
- Ràng buộc `ck_fee_refund_done`: `((((status) <> 'REFUNDED') OR ((method IS NOT NULL) AND (receiver_name IS NOT NULL) AND (amount_refunded IS NOT NULL) AND (voucher_no IS NOT NULL) AND (refund_date IS NOT NULL) AND (refunded_at IS NOT NULL))))`
- Ràng buộc `ck_fee_refund_method`: `(((method IS NULL) OR ((method) = ANY (ARRAY['CASH', 'TRANSFER']))))`
- Ràng buộc `ck_fee_refund_status`: `(((status) = ANY (ARRAY['PENDING', 'NEED_DOCS', 'REFUNDED'])))`
- Chỉ mục `ix_fee_refund_dossier`: `(dossier_id)`
- Chỉ mục `ix_fee_refund_scope`: `(center_code, status, created_at DESC)`
- Chỉ mục `ixf_fee_refund_collection_id`: `(collection_id)`
- Chỉ mục `ixf_fee_refund_receivable_id`: `(receivable_id)`
- Chỉ mục duy nhất `uq_fee_refund_receivable`: `((CASE WHEN (is_deleted = false) THEN receivable_id END))`

#### 3.1.9. Quản lý đối soát thanh toán - `QTHT_DOI_SOAT`

Menu: Quản lý phí.

| Bảng | Mô tả |
|---|---|
| [`bpbd.payment_transaction`](#bpbd-payment-transaction) | Phiên thanh toán trực tuyến. is_simulated = true là thu mô phỏng, không có tiền thật. |
| [`bpbd.reconciliation`](#bpbd-reconciliation) | Bản ghi lệch/nghi vấn thanh toán cần xử lý - UCPS008. |
| [`bpbd.reconciliation_history`](#bpbd-reconciliation-history) | Lịch sử chuyển trạng thái của một lượt đối soát thanh toán, kèm ghi chú của cán bộ. |

<a id="bpbd-payment-transaction"></a>

##### `bpbd.payment_transaction`

Phiên thanh toán trực tuyến. is_simulated = true là thu mô phỏng, không có tiền thật.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `txn_code` | varchar(50) | x |  | Mã giao dịch của HỆ THỐNG MÌNH, sinh lúc khởi tạo phiên - khác mã của cổng thanh toán. |
| 3 | `payment_type` | varchar(50) | x |  | Loại khoản đang trả: phí hồ sơ, phí cấp mã số CSDL... |
| 4 | `reference_code` | varchar(50) | x |  | Mã của đối tượng được trả tiền (mã hồ sơ hoặc mã yêu cầu cấp mã) - đường lần ngược về nghiệp vụ. |
| 5 | `dossier_id` | uuid |  |  | bpbd.dossier nếu là phí hồ sơ. NULL với khoản không gắn hồ sơ, ví dụ cấp mã số CSDL. |
| 6 | `payer_account_id` | uuid |  |  | admin.account.id người trả. NULL với khách vãng lai. |
| 7 | `amount` | numeric(18,0) | x |  | Số tiền, đơn vị đồng. |
| 8 | `description` | varchar(500) | x |  | Nội dung chuyển tiền hiện trên cổng thanh toán. |
| 9 | `beneficiary_code` | varchar(50) | x |  | [DM_08] Trung tâm thụ hưởng khoản tiền. |
| 10 | `return_url` | varchar(500) | x |  | Địa chỉ cổng thanh toán đưa người dùng quay lại sau khi trả xong. |
| 11 | `status` | varchar(20) | x |  | Trạng thái phiên thanh toán: khởi tạo, thành công, thất bại, hủy. |
| 12 | `gateway_txn_code` | varchar(50) |  |  | Mã giao dịch do CỔNG THANH TOÁN trả về - dùng để đối soát với sao kê. |
| 13 | `method` | varchar(100) |  |  | Phương thức người dùng đã chọn trên cổng (thẻ, ví, ngân hàng...). |
| 14 | `paid_at` | timestamptz |  |  | Thời điểm cổng báo trả tiền thành công. NULL khi chưa thành công. |
| 15 | `error_reason` | varchar(500) |  |  | Lý do cổng báo thất bại. |
| 16 | `is_simulated` | boolean | x |  | TRUE khi trả qua cổng GIẢ LẬP. Lọc cột này ra đúng danh sách giao dịch phải làm lại khi cắm cổng thật. |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_payment_txn_code`: `(txn_code)`
- Ràng buộc `payment_transaction_amount_check`: `((amount > (0)))`
- Chỉ mục `ix_payment_txn_dossier`: `(dossier_id)`
- Chỉ mục `ix_payment_txn_reference`: `(reference_code)`
- Chỉ mục `ix_payment_txn_simulated`: `(is_simulated)`

<a id="bpbd-reconciliation"></a>

##### `bpbd.reconciliation`

Bản ghi lệch/nghi vấn thanh toán cần xử lý - UCPS008.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `dossier_code` | varchar(50) |  |  | Mã hồ sơ liên quan. NULL với giao dịch chưa xác định được hồ sơ. |
| 3 | `transaction_code` | varchar(100) | x |  | Mã giao dịch trên sao kê của cổng thanh toán. |
| 4 | `business_type` | varchar(50) |  |  | Loại nghiệp vụ sinh ra khoản tiền này. |
| 5 | `recon_type` | varchar(20) | x |  | SHORT lệch thiếu \| OVER lệch thừa \| SUSPECT nghi vấn \| UNIDENTIFIED chưa xác định \| REFUND hoàn tiền. |
| 6 | `amount_due` | numeric(18,0) |  |  | Số tiền HỆ THỐNG ghi nhận phải thu. |
| 7 | `amount_paid` | numeric(18,0) |  |  | Số tiền trên SAO KÊ. Lệch với amount_due là phát sinh sai lệch phải xử lý. |
| 8 | `amount_refund` | numeric(18,0) |  |  | Số tiền hoàn, chỉ có với dòng thuộc nhóm hoàn tiền. |
| 9 | `status` | varchar(30) | x | 'PENDING' | Trạng thái đối soát: khớp, lệch, đã xử lý, đang hoàn tiền... |
| 10 | `occurred_at` | timestamptz | x | now() | Thời điểm giao dịch xảy ra theo sao kê - lưới sắp xếp mặc định theo cột này. |
| 11 | `note` | varchar(1000) |  |  | Ghi chú của cán bộ khi xử lý sai lệch. |
| 12 | `requester_name` | varchar(255) |  |  | Người yêu cầu trên hồ sơ phát sinh khoản tiền |
| 13 | `handler_name` | varchar(255) |  |  | Cán bộ đổi trạng thái xử lý gần nhất |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_recon_status`: `(((status) = ANY (ARRAY['PENDING', 'PROCESSING', 'RESOLVED', 'REFUND_QUEUED', 'REFUND_SENT', 'REFUND_SUCCESS', 'REFUND_FAILED', 'MANUAL'])))`
- Ràng buộc `ck_recon_type`: `(((recon_type) = ANY (ARRAY['SHORT', 'OVER', 'SUSPECT', 'UNIDENTIFIED', 'REFUND'])))`
- Chỉ mục `ix_recon_dossier`: `(dossier_code)`
- Chỉ mục `ix_recon_status`: `(status, occurred_at DESC)`
- Chỉ mục duy nhất `uq_recon_giao_dich`: `((CASE WHEN (is_deleted = false) THEN transaction_code END))`

<a id="bpbd-reconciliation-history"></a>

##### `bpbd.reconciliation_history`

Lịch sử chuyển trạng thái của một lượt đối soát thanh toán, kèm ghi chú của cán bộ.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `reconciliation_id` | uuid | x |  | Dòng đối soát bị chuyển trạng thái. |
| 3 | `from_status` | varchar(30) |  |  | Trạng thái trước khi chuyển. |
| 4 | `to_status` | varchar(30) | x |  | Trạng thái sau khi chuyển. |
| 5 | `note` | varchar(1000) |  |  | Ghi chú cán bộ nhập khi chuyển trạng thái. |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Khóa ngoại `reconciliation_history_reconciliation_id_fkey`: `(reconciliation_id)` → [`bpbd.reconciliation`](#bpbd-reconciliation) `(id)`
- Chỉ mục `ix_recon_history`: `(reconciliation_id, created_at)`

#### 3.1.10. Quản lý tham mưu xây dựng VBQPPL, chương trình, KH công tác - `DKGD_THAM_MUU`

Menu: Quản lý nghiệp vụ chuyên ngành.

| Bảng | Mô tả |
|---|---|
| [`bpbd.legal_draft`](#bpbd-legal-draft) | Hồ sơ tham mưu xây dựng văn bản quy phạm pháp luật - UC231, UC232. |
| [`bpbd.legal_review`](#bpbd-legal-review) | Hồ sơ tham mưu rà soát, hệ thống hóa, hợp nhất VBQPPL và pháp điển - UC235, UC236. |
| [`bpbd.work_plan`](#bpbd-work-plan) | Chương trình, kế hoạch công tác - UC233, UC234. |

<a id="bpbd-legal-draft"></a>

##### `bpbd.legal_draft`

Hồ sơ tham mưu xây dựng văn bản quy phạm pháp luật - UC231, UC232.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính UUID v7. |
| 2 | `code` | varchar(30) | x |  | Mã hồ sơ tham mưu TM-VB-[NĂM]-[STT], hệ thống tự sinh. |
| 3 | `name` | varchar(500) | x |  | Tên văn bản/dự thảo; không trùng giữa các hồ sơ chưa xóa. |
| 4 | `doc_type` | varchar(30) | x |  | Loại văn bản - mã danh mục [DM_21]. |
| 5 | `department_role` | varchar(20) | x |  | Vai trò của Cục: LEAD Chủ trì soạn thảo; COORDINATE Phối hợp soạn thảo. |
| 6 | `lead_unit_id` | uuid | x |  | Đơn vị chủ trì soạn thảo [DM_DON_VI] (admin.org_unit). |
| 7 | `coordinating_unit_ids` | varchar(2000) |  |  | Các đơn vị phối hợp [DM_DON_VI], danh sách id cách nhau dấu phẩy. |
| 8 | `officer_id` | uuid | x |  | Cán bộ tham mưu phụ trách (admin.account.id). |
| 9 | `start_date` | date | x |  | Ngày bắt đầu thực hiện; không lớn hơn ngày hiện tại. |
| 10 | `expected_date` | date | x |  | Ngày hoàn thành dự kiến; không nhỏ hơn ngày bắt đầu. |
| 11 | `issued_date` | date |  |  | Ngày ban hành thực tế; bắt buộc khi trạng thái Đã ban hành. |
| 12 | `status` | varchar(20) | x |  | Trạng thái tiến độ: DRAFTING Đang soạn thảo; CONSULTING Đang lấy ý kiến; APPRAISING Đang thẩm định; SIGNING Đang trình ký; ISSUED Đã ban hành; SUSPENDED Tạm dừng/Hủy bỏ. |
| 13 | `note` | varchar(1000) |  |  | Ghi chú hồ sơ. |
| 14 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ lập hồ sơ (admin.org_unit). |
| 15 | `created_by_account_id` | uuid |  |  | Tài khoản cán bộ lập hồ sơ (admin.account.id). |
| 16 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm. |
| 17 | `deleted_by_account_id` | uuid |  |  | Tài khoản thực hiện xóa (admin.account.id). |
| 18 | `delete_reason` | varchar(500) |  |  | Lý do xóa bắt buộc nhập ở popup xác nhận xóa. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_legal_draft_role`: `(((department_role) = ANY (ARRAY['LEAD', 'COORDINATE'])))`
- Ràng buộc `ck_legal_draft_status`: `(((status) = ANY (ARRAY['DRAFTING', 'CONSULTING', 'APPRAISING', 'SIGNING', 'ISSUED', 'SUSPENDED'])))`
- Chỉ mục `ix_legal_draft_start`: `(start_date)`
- Chỉ mục duy nhất `uq_legal_draft_code`: `(code)`

<a id="bpbd-legal-review"></a>

##### `bpbd.legal_review`

Hồ sơ tham mưu rà soát, hệ thống hóa, hợp nhất VBQPPL và pháp điển - UC235, UC236.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính UUID v7. |
| 2 | `code` | varchar(30) | x |  | Số hiệu hồ sơ HS-[NĂM]-[STT], hệ thống tự sinh. |
| 3 | `created_date` | date | x |  | Bước 1 - Ngày lập hồ sơ. |
| 4 | `review_type` | varchar(20) | x |  | Bước 1 - Loại tham mưu: REVIEW Rà soát; SYSTEMATIZE Hệ thống hóa; CONSOLIDATE Hợp nhất; CODIFY Pháp điển. |
| 5 | `legal_field` | varchar(30) |  |  | Bước 1 - Lĩnh vực pháp luật: GDBD Giao dịch bảo đảm; BTNN Bồi thường nhà nước; CIVIL_STATUS Hộ tịch; CIVIL_JUDGMENT Thi hành án dân sự; OTHER Khác. |
| 6 | `impl_year` | integer |  |  | Bước 1 - Năm thực hiện. |
| 7 | `basis_plan` | varchar(100) |  |  | Bước 1 - Số/Kế hoạch căn cứ thực hiện. |
| 8 | `lead_unit_id` | uuid |  |  | Bước 1 - Đơn vị chủ trì [DM_DON_VI]. |
| 9 | `officer_id` | uuid |  |  | Bước 1 - Cán bộ phụ trách (admin.account.id). |
| 10 | `identity_note` | varchar(1000) |  |  | Bước 1 - Ghi chú định danh. |
| 11 | `doc_name` | varchar(500) |  |  | Bước 2 - Tên văn bản QPPL. |
| 12 | `doc_number` | varchar(100) |  |  | Bước 2 - Số, ký hiệu văn bản; không kiểm tra trùng. |
| 13 | `doc_type` | varchar(30) |  |  | Bước 2 - Loại văn bản [DM_21]. |
| 14 | `issuing_agency_id` | uuid |  |  | Bước 2 - Cơ quan ban hành (admin.org_unit). |
| 15 | `doc_issued_date` | date |  |  | Bước 2 - Ngày ban hành văn bản. |
| 16 | `effective_date` | date |  |  | Bước 2 - Ngày có hiệu lực. |
| 17 | `expiry_date` | date |  |  | Bước 2 - Ngày hết hiệu lực. |
| 18 | `effect_status` | varchar(20) |  |  | Bước 2 - Hiệu lực hiện tại: EFFECTIVE Còn hiệu lực; EXPIRED Hết hiệu lực; PARTIAL Hết hiệu lực một phần. |
| 19 | `related_docs` | varchar(500) |  |  | Bước 2 - Văn bản thay thế/sửa đổi liên quan. |
| 20 | `doc_summary` | varchar(2000) |  |  | Bước 2 - Tóm tắt nội dung văn bản. |
| 21 | `review_result` | varchar(20) |  |  | Bước 3 - Kết quả rà soát: SUITABLE Còn phù hợp; AMEND Cần sửa đổi; REPLACE Cần thay thế; REPEAL Cần bãi bỏ; SUSPEND Cần đình chỉ thi hành; NEW Cần ban hành mới. |
| 22 | `amend_content` | varchar(2000) |  |  | Bước 3 - Nội dung cụ thể cần sửa đổi/bổ sung; bắt buộc khi kết quả là Cần sửa đổi. |
| 23 | `conflicts` | varchar(1000) |  |  | Bước 3 - Mâu thuẫn/chồng chéo với văn bản khác. |
| 24 | `obstacles` | varchar(1000) |  |  | Bước 3 - Bất cập, vướng mắc trong thực tiễn thi hành. |
| 25 | `recommendation` | varchar(20) |  |  | Bước 3 - Kiến nghị xử lý: KEEP Giữ nguyên; AMEND Sửa đổi, bổ sung; REPLACE Thay thế; REPEAL Bãi bỏ toàn bộ hoặc một phần; SUSPEND Đình chỉ thi hành hoặc ngưng hiệu lực; CONSOLIDATE Hợp nhất; NEW Ban hành mới. |
| 26 | `competent_agency_id` | uuid |  |  | Bước 3 - Cơ quan có thẩm quyền xử lý (admin.org_unit). |
| 27 | `priority` | varchar(20) |  |  | Bước 3 - Mức độ ưu tiên: URGENT Khẩn cấp; NECESSARY Cần thiết; PLANNED Theo kế hoạch. |
| 28 | `recommendation_deadline` | date |  |  | Bước 3 - Thời hạn xử lý kiến nghị; không nhỏ hơn ngày lập hồ sơ. |
| 29 | `sys_period` | varchar(20) |  |  | Bước 4A - Tên kỳ hệ thống hóa 5 năm, dạng 2019-2023. |
| 30 | `sys_date` | date |  |  | Bước 4A - Thời điểm hệ thống hóa = 31/12 năm cuối kỳ, hệ thống tự tính. |
| 31 | `sys_classification` | varchar(30) |  |  | Bước 4A - Kết quả xếp loại: EFFECTIVE_ALL, EFFECTIVE_PART, EXPIRED_ALL, EXPIRED_PART, SUSPENDED_ALL, SUSPENDED_PART. |
| 32 | `sys_output_list` | varchar(20) |  |  | Bước 4A - Loại danh mục đầu ra: LIST_1 còn hiệu lực; LIST_2 hết/ngưng hiệu lực; LIST_3 cần sửa đổi, bổ sung, thay thế, bãi bỏ, ban hành mới. |
| 33 | `sys_lead_agency` | varchar(20) |  |  | Bước 4A - Cơ quan chủ trì hệ thống hóa: MOJ Bộ Tư pháp; MINISTRY Bộ chủ quản; PROVINCE UBND tỉnh. |
| 34 | `sys_decision_no` | varchar(100) |  |  | Bước 4A - Số quyết định công bố kết quả hệ thống hóa. |
| 35 | `sys_published_date` | date |  |  | Bước 4A - Ngày công bố kết quả. |
| 36 | `codify_mode` | varchar(20) |  |  | Bước 4B - Hình thức pháp điển: NEW_ITEM Pháp điển đề mục mới; UPDATE_ITEM Cập nhật đề mục đã công bố. |
| 37 | `codify_update_item` | varchar(255) |  |  | Bước 4B - Đề mục cần cập nhật (khi cập nhật đề mục đã công bố). |
| 38 | `codify_topic` | varchar(255) |  |  | Bước 4B - Chủ đề pháp điển. |
| 39 | `codify_item_name` | varchar(255) |  |  | Bước 4B - Tên đề mục pháp điển. |
| 40 | `codify_item_code` | varchar(50) |  |  | Bước 4B - Mã đề mục. |
| 41 | `codify_position` | varchar(250) |  |  | Bước 4B - Vị trí trong đề mục. |
| 42 | `codify_agency_id` | uuid |  |  | Bước 4B - Bộ/cơ quan thực hiện pháp điển (admin.org_unit). |
| 43 | `codify_done_date` | date |  |  | Bước 4B - Ngày hoàn thành pháp điển. |
| 44 | `consolidation_originals` | varchar(500) |  |  | Bước 4C - Danh sách văn bản gốc được hợp nhất. |
| 45 | `consolidation_amendments` | varchar(1000) |  |  | Bước 4C - Danh sách văn bản sửa đổi, bổ sung qua từng lần. |
| 46 | `consolidated_number` | varchar(100) |  |  | Bước 4C - Số, ký hiệu văn bản hợp nhất. |
| 47 | `consolidated_sign_date` | date |  |  | Bước 4C - Ngày ký văn bản hợp nhất. |
| 48 | `consolidated_signer` | varchar(100) |  |  | Bước 4C - Người ký văn bản hợp nhất. |
| 49 | `consolidation_deadline` | date |  |  | Bước 4C - Thời hạn hoàn thành hợp nhất theo quy định, tính bằng ngày làm việc từ ngày ban hành văn bản. |
| 50 | `consolidation_note` | varchar(1000) |  |  | Bước 4C - Ghi chú nội dung hợp nhất. |
| 51 | `status` | varchar(20) | x |  | Bước 5 - Trạng thái hồ sơ: NEW Mới tạo; IN_PROGRESS Đang thực hiện; DONE Hoàn thành. |
| 52 | `basis` | varchar(30) |  |  | Bước 5 - Căn cứ thực hiện: WORK_PLAN Kế hoạch công tác; LEADER_DIRECTION Chỉ đạo lãnh đạo; MINISTRY_REQUEST Yêu cầu Bộ; DRAFTING_PROGRAM Chương trình XDVB. |
| 53 | `phase` | varchar(20) |  |  | Bước 5 - Giai đoạn: COLLECTING Thu thập; ANALYZING Phân tích; REPORTING Dự thảo báo cáo; DONE Hoàn thành. |
| 54 | `review_start_date` | date |  |  | Bước 5 - Ngày bắt đầu rà soát. |
| 55 | `expected_date` | date |  |  | Bước 5 - Ngày hoàn thành dự kiến. |
| 56 | `completed_date` | date |  |  | Bước 5 - Ngày hoàn thành thực tế; bắt buộc khi trạng thái Hoàn thành. |
| 57 | `progress_note` | varchar(1000) |  |  | Bước 5 - Ghi chú tiến độ. |
| 58 | `is_draft` | boolean | x | false | TRUE = bản lưu nháp, chưa qua kiểm tra đủ 6 bước. |
| 59 | `draft_step` | integer |  |  | Bước đang nhập khi lưu nháp (1-6). |
| 60 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ lập hồ sơ (admin.org_unit). |
| 61 | `created_by_account_id` | uuid |  |  | Tài khoản cán bộ lập hồ sơ (admin.account.id). |
| 62 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm. |
| 63 | `deleted_by_account_id` | uuid |  |  | Tài khoản thực hiện xóa (admin.account.id). |
| 64 | `delete_reason` | varchar(500) |  |  | Lý do xóa bắt buộc nhập ở popup xác nhận xóa. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_legal_review_status`: `(((status) = ANY (ARRAY['NEW', 'IN_PROGRESS', 'DONE'])))`
- Ràng buộc `ck_legal_review_type`: `(((review_type) = ANY (ARRAY['REVIEW', 'SYSTEMATIZE', 'CONSOLIDATE', 'CODIFY'])))`
- Chỉ mục duy nhất `uq_legal_review_code`: `(code)`

<a id="bpbd-work-plan"></a>

##### `bpbd.work_plan`

Chương trình, kế hoạch công tác - UC233, UC234.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính UUID v7. |
| 2 | `code` | varchar(30) | x |  | Mã chương trình/kế hoạch KH-CT-[NĂM]-[STT], hệ thống tự sinh. |
| 3 | `name` | varchar(500) | x |  | Tên chương trình/kế hoạch; không trùng giữa các bản ghi chưa xóa. |
| 4 | `content` | varchar(2000) | x |  | Nội dung chương trình/kế hoạch. |
| 5 | `lead_unit_id` | uuid | x |  | Đơn vị chủ trì [DM_DON_VI] (admin.org_unit). |
| 6 | `executing_unit_id` | uuid | x |  | Đơn vị thực hiện [DM_DON_VI] (admin.org_unit). |
| 7 | `decision_no` | varchar(100) |  |  | Số quyết định ban hành kế hoạch. |
| 8 | `issued_date` | date |  |  | Ngày ban hành quyết định; không lớn hơn ngày hiện tại. |
| 9 | `start_date` | date | x |  | Ngày bắt đầu triển khai; không lớn hơn ngày hiện tại. |
| 10 | `due_date` | date | x |  | Hạn hoàn thành; không nhỏ hơn ngày bắt đầu triển khai. |
| 11 | `progress` | integer | x | 0 | Tỉ lệ hoàn thành (%), số nguyên 0-100. |
| 12 | `completed_date` | date |  |  | Ngày thực tế hoàn thành; bắt buộc khi trạng thái Đã hoàn thành. |
| 13 | `status` | varchar(20) | x |  | Trạng thái: NOT_STARTED Chưa thực hiện; IN_PROGRESS Đang triển khai; COMPLETED Đã hoàn thành; SUSPENDED Tạm dừng/Hủy bỏ. |
| 14 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ lập hồ sơ (admin.org_unit). |
| 15 | `created_by_account_id` | uuid |  |  | Tài khoản cán bộ lập hồ sơ (admin.account.id). |
| 16 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm. |
| 17 | `deleted_by_account_id` | uuid |  |  | Tài khoản thực hiện xóa (admin.account.id). |
| 18 | `delete_reason` | varchar(500) |  |  | Lý do xóa bắt buộc nhập ở popup xác nhận xóa. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_work_plan_progress`: `(((progress >= 0) AND (progress <= 100)))`
- Ràng buộc `ck_work_plan_status`: `(((status) = ANY (ARRAY['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED', 'SUSPENDED'])))`
- Chỉ mục duy nhất `uq_work_plan_code`: `(code)`

#### 3.1.11. Quản lý kiểm tra và theo dõi thi hành pháp luật - `DKGD_KIEM_TRA_THEO_DOI`

Menu: Quản lý nghiệp vụ chuyên ngành.

| Bảng | Mô tả |
|---|---|
| [`bpbd.oversight_plan`](#bpbd-oversight-plan) | Kế hoạch kiểm tra chuyên ngành / theo dõi thi hành pháp luật về BPBĐ - WebAdmin-042..052. |
| [`bpbd.oversight_member`](#bpbd-oversight-member) | Thành viên đoàn kiểm tra / tổ công tác của kế hoạch. |
| [`bpbd.oversight_round`](#bpbd-oversight-round) | Đợt kiểm tra/theo dõi - một đơn vị được kiểm tra hoặc theo dõi thuộc kế hoạch. |
| [`bpbd.oversight_round_history`](#bpbd-oversight-round-history) | Lịch sử thay đổi tình trạng thực hiện của đợt. |
| [`bpbd.oversight_result`](#bpbd-oversight-result) | Kết quả kiểm tra/theo dõi của một đợt (mỗi đợt tối đa một kết quả). |

<a id="bpbd-oversight-plan"></a>

##### `bpbd.oversight_plan`

Kế hoạch kiểm tra chuyên ngành / theo dõi thi hành pháp luật về BPBĐ - WebAdmin-042..052.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính UUID v7. |
| 2 | `code` | varchar(30) | x |  | Số hiệu kế hoạch KH-KT-[NĂM]-[STT] (kiểm tra) hoặc KH-TD-[NĂM]-[STT] (theo dõi), hệ thống tự sinh. |
| 3 | `activity_type` | varchar(20) | x |  | Loại hoạt động: INSPECTION Kiểm tra chuyên ngành; MONITORING Theo dõi thi hành pháp luật. |
| 4 | `plan_year` | integer | x |  | Năm kế hoạch. |
| 5 | `name` | varchar(500) | x |  | Tên kế hoạch. |
| 6 | `legal_basis` | varchar(500) |  |  | Căn cứ ban hành kế hoạch. |
| 7 | `assignment_doc_no` | varchar(100) |  |  | Số quyết định/công văn giao nhiệm vụ; bắt buộc khi không phải bản nháp. |
| 8 | `lead_unit_id` | uuid |  |  | Đơn vị chủ trì [DM_DON_VI] (admin.org_unit); bắt buộc khi không phải bản nháp. |
| 9 | `signer_id` | uuid |  |  | Lãnh đạo phụ trách ký kế hoạch (admin.account.id); bắt buộc khi không phải bản nháp. |
| 10 | `issued_date` | date |  |  | Ngày ban hành kế hoạch. |
| 11 | `status` | varchar(20) | x |  | Trạng thái kế hoạch: DRAFT Dự thảo; ISSUED Đã ban hành; IN_PROGRESS Đang thực hiện; COMPLETED Hoàn thành; CANCELLED Hủy. |
| 12 | `note` | varchar(1000) |  |  | Ghi chú kế hoạch. |
| 13 | `province_codes` | varchar(2000) |  |  | Phạm vi địa bàn - mã tỉnh/thành [DM_13], cách nhau dấu phẩy. |
| 14 | `target_types` | varchar(500) |  |  | Loại đối tượng kiểm tra/theo dõi, cách nhau dấu phẩy: LAND_REGISTRY, CREDIT_INSTITUTION, NOTARY, REGIONAL_OFFICE, OTHER. |
| 15 | `expected_units` | integer | x | 1 | Số lượng đơn vị dự kiến. |
| 16 | `expected_start` | date |  |  | Thời gian dự kiến bắt đầu. |
| 17 | `expected_end` | date |  |  | Thời gian dự kiến kết thúc. |
| 18 | `legal_ground` | varchar(1000) |  |  | Căn cứ pháp lý kiểm tra hoặc theo dõi (theo loại hoạt động). |
| 19 | `content` | varchar(2000) |  |  | Nội dung kiểm tra/theo dõi. |
| 20 | `objective` | varchar(2000) |  |  | Mục tiêu, yêu cầu. |
| 21 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ lập kế hoạch (admin.org_unit). |
| 22 | `created_by_account_id` | uuid |  |  | Tài khoản cán bộ lập kế hoạch (admin.account.id). |
| 23 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm. |
| 24 | `deleted_by_account_id` | uuid |  |  | Tài khoản thực hiện xóa (admin.account.id). |
| 25 | `delete_reason` | varchar(500) |  |  | Lý do xóa (không bắt buộc ở màn này). |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_oversight_plan_status`: `(((status) = ANY (ARRAY['DRAFT', 'ISSUED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'])))`
- Ràng buộc `ck_oversight_plan_type`: `(((activity_type) = ANY (ARRAY['INSPECTION', 'MONITORING'])))`
- Chỉ mục `ix_oversight_plan_year`: `(plan_year)`
- Chỉ mục duy nhất `uq_oversight_plan_code`: `(code)`

<a id="bpbd-oversight-member"></a>

##### `bpbd.oversight_member`

Thành viên đoàn kiểm tra / tổ công tác của kế hoạch.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính UUID v7. |
| 2 | `plan_id` | uuid | x |  | Kế hoạch (bpbd.oversight_plan). |
| 3 | `full_name` | varchar(200) | x |  | Họ và tên. |
| 4 | `job_title` | varchar(200) |  |  | Chức vụ. |
| 5 | `role` | varchar(20) | x |  | Vai trò trong đoàn: LEADER Trưởng đoàn; MEMBER Thành viên; SECRETARY Thư ký. |
| 6 | `unit_name` | varchar(300) |  |  | Đơn vị công tác. |
| 7 | `phone` | varchar(20) |  |  | Số điện thoại. |
| 8 | `sort_order` | integer | x | 0 | Thứ tự dòng trong bảng thành viên. |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `oversight_member_plan_id_fkey`: `(plan_id)` → [`bpbd.oversight_plan`](#bpbd-oversight-plan) `(id)`
- Ràng buộc `ck_oversight_member_role`: `(((role) = ANY (ARRAY['LEADER', 'MEMBER', 'SECRETARY'])))`
- Chỉ mục `ix_oversight_member_plan`: `(plan_id)`

<a id="bpbd-oversight-round"></a>

##### `bpbd.oversight_round`

Đợt kiểm tra/theo dõi - một đơn vị được kiểm tra hoặc theo dõi thuộc kế hoạch.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính UUID v7. |
| 2 | `plan_id` | uuid | x |  | Kế hoạch (bpbd.oversight_plan). |
| 3 | `unit_name` | varchar(300) | x |  | Tên đơn vị được kiểm tra/theo dõi. |
| 4 | `unit_type` | varchar(30) | x |  | Loại đơn vị, cùng bộ giá trị với loại đối tượng của kế hoạch. |
| 5 | `province_code` | varchar(20) | x |  | Địa bàn - mã tỉnh/thành [DM_13]; nằm trong phạm vi của kế hoạch. |
| 6 | `address` | varchar(500) |  |  | Địa chỉ cụ thể. |
| 7 | `expected_start` | date |  |  | Ngày dự kiến bắt đầu. |
| 8 | `expected_end` | date |  |  | Ngày dự kiến kết thúc. |
| 9 | `actual_start` | date |  |  | Ngày thực tế bắt đầu. |
| 10 | `actual_end` | date |  |  | Ngày thực tế kết thúc. |
| 11 | `status` | varchar(20) | x |  | Tình trạng thực hiện: NOT_STARTED Chưa thực hiện; IN_PROGRESS Đang thực hiện; DONE Hoàn thành; POSTPONED Hoãn; CANCELLED Hủy. |
| 12 | `in_charge_name` | varchar(200) |  |  | Người phụ trách đợt - họ tên một thành viên đoàn. |
| 13 | `note` | varchar(1000) |  |  | Ghi chú tiến độ. |
| 14 | `reason` | varchar(1000) |  |  | Lý do hoãn/hủy; bắt buộc khi tình trạng là Hoãn hoặc Hủy. |
| 15 | `resume_date` | date |  |  | Ngày dự kiến thực hiện lại (khi Hoãn). |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `oversight_round_plan_id_fkey`: `(plan_id)` → [`bpbd.oversight_plan`](#bpbd-oversight-plan) `(id)`
- Ràng buộc `ck_oversight_round_status`: `(((status) = ANY (ARRAY['NOT_STARTED', 'IN_PROGRESS', 'DONE', 'POSTPONED', 'CANCELLED'])))`
- Chỉ mục `ix_oversight_round_plan`: `(plan_id)`

<a id="bpbd-oversight-round-history"></a>

##### `bpbd.oversight_round_history`

Lịch sử thay đổi tình trạng thực hiện của đợt.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính UUID v7. |
| 2 | `round_id` | uuid | x |  | Đợt (bpbd.oversight_round). |
| 3 | `changed_by_account_id` | uuid |  |  | Người sửa (admin.account.id). |
| 4 | `old_status` | varchar(20) |  |  | Tình trạng cũ; trống ở lần tạo đợt. |
| 5 | `new_status` | varchar(20) | x |  | Tình trạng mới. |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `oversight_round_history_round_id_fkey`: `(round_id)` → [`bpbd.oversight_round`](#bpbd-oversight-round) `(id)`
- Chỉ mục `ix_oversight_round_history_round`: `(round_id)`

<a id="bpbd-oversight-result"></a>

##### `bpbd.oversight_result`

Kết quả kiểm tra/theo dõi của một đợt (mỗi đợt tối đa một kết quả).

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính UUID v7. |
| 2 | `plan_id` | uuid | x |  | Kế hoạch (bpbd.oversight_plan). |
| 3 | `round_id` | uuid | x |  | Đợt đã Hoàn thành được báo cáo kết quả (bpbd.oversight_round). |
| 4 | `actual_from` | date |  |  | Thời gian thực hiện thực tế - từ ngày. |
| 5 | `actual_to` | date |  |  | Thời gian thực hiện thực tế - đến ngày. |
| 6 | `rating` | varchar(20) | x |  | Đánh giá tổng thể; kiểm tra: GOOD, FAIR, AVERAGE, WEAK, SERIOUS; theo dõi: STRICT, BASIC, NOT_MET. |
| 7 | `doc_count` | integer | x | 0 | Số văn bản/giao dịch được kiểm tra. |
| 8 | `violation_count` | integer | x | 0 | Số tồn tại, sai phạm phát hiện. |
| 9 | `violation_content` | varchar(2000) |  |  | Nội dung tồn tại, sai phạm. |
| 10 | `cause` | varchar(2000) |  |  | Nguyên nhân sai phạm. |
| 11 | `unit_recommendation` | varchar(2000) |  |  | Kiến nghị với đơn vị được kiểm tra/theo dõi. |
| 12 | `superior_recommendation` | varchar(2000) |  |  | Kiến nghị với cơ quan cấp trên. |
| 13 | `handling_forms` | varchar(300) |  |  | Hình thức xử lý, cách nhau dấu phẩy; bộ giá trị theo loại hoạt động. |
| 14 | `remedy_deadline` | date |  |  | Thời hạn khắc phục. |
| 15 | `handling_status` | varchar(20) | x |  | Trạng thái xử lý: NOT_HANDLED Chưa xử lý; HANDLING Đang xử lý; REMEDIED Đã khắc phục; NOT_REMEDIED Không khắc phục; OVERDUE Quá hạn. |
| 16 | `handling_note` | varchar(2000) |  |  | Ghi chú xử lý. |
| 17 | `conclusion_no` | varchar(100) |  |  | Số kết luận kiểm tra / số báo cáo theo dõi; bắt buộc khi Lưu (không bắt buộc khi Lưu nháp). |
| 18 | `signed_date` | date |  |  | Ngày ký văn bản. |
| 19 | `signer_id` | uuid |  |  | Người ký văn bản (admin.account.id). |
| 20 | `is_final` | boolean | x | false | TRUE khi bấm Lưu (đã chốt nhóm dữ liệu); FALSE khi Lưu nháp. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `oversight_result_plan_id_fkey`: `(plan_id)` → [`bpbd.oversight_plan`](#bpbd-oversight-plan) `(id)`
- Khóa ngoại `oversight_result_round_id_fkey`: `(round_id)` → [`bpbd.oversight_round`](#bpbd-oversight-round) `(id)`
- Ràng buộc `ck_oversight_result_handling`: `(((handling_status) = ANY (ARRAY['NOT_HANDLED', 'HANDLING', 'REMEDIED', 'NOT_REMEDIED', 'OVERDUE'])))`
- Ràng buộc `ck_oversight_result_rating`: `(((rating) = ANY (ARRAY['GOOD', 'FAIR', 'AVERAGE', 'WEAK', 'SERIOUS', 'STRICT', 'BASIC', 'NOT_MET'])))`
- Chỉ mục `ix_oversight_result_plan`: `(plan_id)`
- Chỉ mục `ixf_oversight_result_round_id`: `(round_id)`
- Chỉ mục duy nhất `uq_oversight_result_round`: `((CASE WHEN (NOT is_deleted) THEN round_id END))`

#### 3.1.12. Quản lý hướng dẫn nghiệp vụ và thẩm định - `DKGD_HUONG_DAN_THAM_DINH`

Menu: Quản lý nghiệp vụ chuyên ngành.

| Bảng | Mô tả |
|---|---|
| [`bpbd.guidance_request`](#bpbd-guidance-request) | Yêu cầu hướng dẫn chuyên môn, nghiệp vụ về BPBĐ từ địa phương - WebAdmin-054. |
| [`bpbd.appraisal_request`](#bpbd-appraisal-request) | Hồ sơ thẩm định, góp ý dự thảo văn bản, đề án, dự án - WebAdmin-055. |

<a id="bpbd-guidance-request"></a>

##### `bpbd.guidance_request`

Yêu cầu hướng dẫn chuyên môn, nghiệp vụ về BPBĐ từ địa phương - WebAdmin-054.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính UUID v7. |
| 2 | `code` | varchar(30) | x |  | Mã hồ sơ YCHD-[NĂM]-[STT], hệ thống tự sinh. |
| 3 | `unit_id` | uuid |  |  | Đơn vị, tổ chức gửi yêu cầu [DM_DON_VI] (admin.org_unit). |
| 4 | `unit_name` | varchar(300) | x |  | Tên đơn vị gửi yêu cầu tại thời điểm lưu, để tra cứu theo tên. |
| 5 | `receive_date` | date | x |  | Ngày tiếp nhận yêu cầu. |
| 6 | `due_date` | date | x |  | Hạn xử lý, trả lời; không nhỏ hơn ngày tiếp nhận. |
| 7 | `summary` | varchar(4000) | x |  | Tóm tắt nội dung vướng mắc cần hướng dẫn. |
| 8 | `status` | varchar(20) | x |  | Trạng thái xử lý: NEW Mới tiếp nhận; PROCESSING Đang xử lý; REPLIED Đã ban hành văn bản trả lời (khóa hồ sơ). Quá hạn là trạng thái suy ra từ hạn xử lý. |
| 9 | `reply_no` | varchar(100) |  |  | Số, ký hiệu văn bản trả lời. |
| 10 | `reply_date` | date |  |  | Ngày ban hành văn bản trả lời. |
| 11 | `signer_name` | varchar(200) |  |  | Người ký ban hành văn bản trả lời. |
| 12 | `reply_excerpt` | varchar(2000) |  |  | Trích yếu nội dung văn bản trả lời. |
| 13 | `keywords` | varchar(500) |  |  | Từ khóa, chủ đề nghiệp vụ vướng mắc, cách nhau dấu phẩy: LAND_USE_RIGHT, ASSET_ON_LAND, VEHICLE, JURISDICTION, PROCEDURE. |
| 14 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ tiếp nhận (admin.org_unit). |
| 15 | `created_by_account_id` | uuid |  |  | Tài khoản cán bộ tiếp nhận (admin.account.id). |
| 16 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm. |
| 17 | `deleted_by_account_id` | uuid |  |  | Tài khoản thực hiện xóa (admin.account.id). |
| 18 | `delete_reason` | varchar(500) |  |  | Lý do xóa (không bắt buộc ở màn này). |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_guidance_request_status`: `(((status) = ANY (ARRAY['NEW', 'PROCESSING', 'REPLIED'])))`
- Chỉ mục `ix_guidance_request_receive`: `(receive_date)`
- Chỉ mục duy nhất `uq_guidance_request_code`: `(code)`

<a id="bpbd-appraisal-request"></a>

##### `bpbd.appraisal_request`

Hồ sơ thẩm định, góp ý dự thảo văn bản, đề án, dự án - WebAdmin-055.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính UUID v7. |
| 2 | `code` | varchar(30) | x |  | Mã hồ sơ TDGY-[NĂM]-[STT], hệ thống tự sinh. |
| 3 | `doc_kind` | varchar(20) | x |  | Loại hình hồ sơ: REGULATION Văn bản QPPL; PROJECT_PLAN Đề án; PROJECT Dự án; OTHER Khác. |
| 4 | `draft_name` | varchar(1000) | x |  | Tên dự thảo văn bản, đề án, dự án. |
| 5 | `lead_agency` | varchar(300) | x |  | Cơ quan, đơn vị chủ trì soạn thảo. |
| 6 | `receive_date` | date | x |  | Ngày tiếp nhận hồ sơ. |
| 7 | `due_date` | date | x |  | Hạn hoàn thành thẩm định; không nhỏ hơn ngày tiếp nhận. |
| 8 | `opinion` | varchar(4000) |  |  | Nội dung, ý kiến thẩm định sơ bộ. |
| 9 | `conclusion` | varchar(30) |  |  | Kết luận thẩm định: QUALIFIED Đạt chất lượng; QUALIFIED_WITH_EDITS Đạt nhưng cần chỉnh sửa; NOT_QUALIFIED Không đạt. |
| 10 | `status` | varchar(20) | x |  | Trạng thái hồ sơ: PENDING Chờ xử lý; REVIEWING Đang thẩm định; DONE Đã hoàn thành ban hành văn bản góp ý (khóa hồ sơ). |
| 11 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ tiếp nhận (admin.org_unit). |
| 12 | `created_by_account_id` | uuid |  |  | Tài khoản cán bộ tiếp nhận (admin.account.id). |
| 13 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm. |
| 14 | `deleted_by_account_id` | uuid |  |  | Tài khoản thực hiện xóa (admin.account.id). |
| 15 | `delete_reason` | varchar(500) |  |  | Lý do xóa (không bắt buộc ở màn này). |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_appraisal_request_conclusion`: `(((conclusion IS NULL) OR ((conclusion) = ANY (ARRAY['QUALIFIED', 'QUALIFIED_WITH_EDITS', 'NOT_QUALIFIED']))))`
- Ràng buộc `ck_appraisal_request_kind`: `(((doc_kind) = ANY (ARRAY['REGULATION', 'PROJECT_PLAN', 'PROJECT', 'OTHER'])))`
- Ràng buộc `ck_appraisal_request_status`: `(((status) = ANY (ARRAY['PENDING', 'REVIEWING', 'DONE'])))`
- Chỉ mục `ix_appraisal_request_receive`: `(receive_date)`
- Chỉ mục duy nhất `uq_appraisal_request_code`: `(code)`

#### 3.1.13. Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - `DKGD_TAP_HUAN_NCKH`

Menu: Quản lý nghiệp vụ chuyên ngành.

| Bảng | Mô tả |
|---|---|
| [`bpbd.training_plan`](#bpbd-training-plan) | Kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm và kết quả thực hiện - WebAdmin-057..066. |
| [`bpbd.research_topic`](#bpbd-research-topic) | Đề tài nghiên cứu khoa học lĩnh vực BPBĐ - WebAdmin-067..076. |
| [`bpbd.research_milestone`](#bpbd-research-milestone) | Mốc tiến độ của đề tài nghiên cứu khoa học (kế hoạch và thực tế). |
| [`bpbd.misc_content`](#bpbd-misc-content) | Nội dung khác liên quan đến tập huấn, nghiên cứu khoa học - WebAdmin-077..081. |

<a id="bpbd-training-plan"></a>

##### `bpbd.training_plan`

Kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm và kết quả thực hiện - WebAdmin-057..066.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính UUID v7. |
| 2 | `code` | varchar(30) | x |  | Mã kế hoạch KH-TH-[NĂM]-[STT], hệ thống tự sinh. |
| 3 | `name` | varchar(250) | x |  | Tên kế hoạch. |
| 4 | `activity_kind` | varchar(20) | x |  | Phân loại hoạt động: TRAINING Tập huấn; CONFERENCE Hội nghị; WORKSHOP Hội thảo; ROUNDTABLE Tọa đàm. |
| 5 | `lead_unit_id` | uuid | x |  | Đơn vị chủ trì [DM_DON_VI] (admin.org_unit). |
| 6 | `coordinating_units` | varchar(500) |  |  | Đơn vị phối hợp, nhập tự do cách nhau dấu phẩy. |
| 7 | `budget` | numeric(18,0) |  |  | Kinh phí dự kiến (VNĐ). |
| 8 | `format` | varchar(20) | x |  | Hình thức tổ chức: IN_PERSON Trực tiếp; ONLINE Trực tuyến. |
| 9 | `location` | varchar(500) |  |  | Địa điểm dự kiến; bắt buộc khi tổ chức trực tiếp. |
| 10 | `expected_start` | date | x |  | Thời gian dự kiến tổ chức - từ ngày. |
| 11 | `expected_end` | date | x |  | Thời gian dự kiến tổ chức - đến ngày. |
| 12 | `content` | varchar(2000) |  |  | Nội dung kế hoạch chi tiết. |
| 13 | `status` | varchar(30) | x |  | Tình trạng thực hiện: NOT_STARTED Chưa thực hiện; RUNNING Đang triển khai; DONE Đã hoàn thành; POSTPONED_OR_CANCELLED Hoãn/Hủy. |
| 14 | `actual_start` | date |  |  | Thời gian thực tế tổ chức - từ ngày. |
| 15 | `actual_end` | date |  |  | Thời gian thực tế tổ chức - đến ngày. |
| 16 | `progress_note` | varchar(2000) |  |  | Nội dung tiến độ / lý do điều chỉnh; bắt buộc khi Hoãn/Hủy. |
| 17 | `attendees` | integer |  |  | Số lượng đại biểu tham dự thực tế; bắt buộc khi Đã hoàn thành. |
| 18 | `result_rating` | varchar(30) |  |  | Đánh giá kết quả: EXCELLENT Xuất sắc; SATISFACTORY Đạt yêu cầu; IMPROVE Cần rút kinh nghiệm. |
| 19 | `main_participants` | varchar(500) |  |  | Thành phần tham dự chính. |
| 20 | `result_report` | varchar(4000) |  |  | Báo cáo tổng kết kết quả. |
| 21 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ lập kế hoạch (admin.org_unit). |
| 22 | `created_by_account_id` | uuid |  |  | Tài khoản cán bộ lập kế hoạch (admin.account.id). |
| 23 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm. |
| 24 | `deleted_by_account_id` | uuid |  |  | Tài khoản thực hiện xóa (admin.account.id). |
| 25 | `delete_reason` | varchar(500) |  |  | Lý do xóa (không bắt buộc ở màn này). |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_training_plan_format`: `(((format) = ANY (ARRAY['IN_PERSON', 'ONLINE'])))`
- Ràng buộc `ck_training_plan_kind`: `(((activity_kind) = ANY (ARRAY['TRAINING', 'CONFERENCE', 'WORKSHOP', 'ROUNDTABLE'])))`
- Ràng buộc `ck_training_plan_rating`: `(((result_rating IS NULL) OR ((result_rating) = ANY (ARRAY['EXCELLENT', 'SATISFACTORY', 'IMPROVE']))))`
- Ràng buộc `ck_training_plan_status`: `(((status) = ANY (ARRAY['NOT_STARTED', 'RUNNING', 'DONE', 'POSTPONED_OR_CANCELLED'])))`
- Chỉ mục `ix_training_plan_start`: `(expected_start)`
- Chỉ mục duy nhất `uq_training_plan_code`: `(code)`

<a id="bpbd-research-topic"></a>

##### `bpbd.research_topic`

Đề tài nghiên cứu khoa học lĩnh vực BPBĐ - WebAdmin-067..076.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính UUID v7. |
| 2 | `code` | varchar(30) | x |  | Mã số đề tài do cán bộ nhập khi đăng ký; không trùng, không sửa sau khi tạo. |
| 3 | `name` | varchar(500) | x |  | Tên đề tài NCKH. |
| 4 | `topic_level` | varchar(20) | x |  | Cấp quản lý: MINISTRY Cấp Bộ; DEPARTMENT Cấp Cục; GRASSROOTS Cấp Cơ sở. |
| 5 | `principal` | varchar(200) | x |  | Chủ nhiệm đề tài. |
| 6 | `lead_unit_id` | uuid | x |  | Đơn vị, phòng ban chủ trì [DM_DON_VI] (admin.org_unit). |
| 7 | `team_members` | varchar(1000) |  |  | Thành viên ban nghiên cứu, nhập tự do. |
| 8 | `expected_start` | date | x |  | Thời gian nghiên cứu dự kiến - từ ngày. |
| 9 | `expected_end` | date | x |  | Thời gian nghiên cứu dự kiến - đến ngày. |
| 10 | `total_months` | integer | x |  | Tổng thời gian thực hiện (số tháng). |
| 11 | `detail_start` | date | x |  | Thời điểm bắt đầu cụ thể. |
| 12 | `detail_end` | date | x |  | Thời điểm kết thúc cụ thể. |
| 13 | `objective` | varchar(2000) |  |  | Mục tiêu nghiên cứu. |
| 14 | `scope` | varchar(2000) |  |  | Phạm vi và đối tượng nghiên cứu. |
| 15 | `content` | varchar(2000) |  |  | Nội dung nghiên cứu chi tiết. |
| 16 | `method` | varchar(2000) |  |  | Phương pháp nghiên cứu. |
| 17 | `expected_result` | varchar(2000) |  |  | Kết quả nghiên cứu dự kiến. |
| 18 | `budget` | numeric(18,0) |  |  | Tổng kinh phí dự kiến (VNĐ). |
| 19 | `funding_source` | varchar(30) |  |  | Nguồn kinh phí: STATE_BUDGET Ngân sách nhà nước; SCIENCE_FUND Quỹ phát triển KHCN; SPONSOR Nguồn tài trợ/Vốn tự có. |
| 20 | `budget_detail` | varchar(2000) |  |  | Chi tiết các khoản chi sơ bộ. |
| 21 | `progress_pct` | integer | x | 0 | Tỷ lệ hoàn thành tổng thể đề tài (0-100). |
| 22 | `overall_status` | varchar(30) | x |  | Tình trạng tổng thể: RUNNING Đang thực hiện; WAITING_ACCEPTANCE Đã hoàn thành tiến độ - Chờ nghiệm thu; ACCEPTED Đã nghiệm thu/Kết thúc; DELAYED Chậm tiến độ; PAUSED Tạm dừng. |
| 23 | `accept_date` | date |  |  | Ngày nghiệm thu chính thức. |
| 24 | `accept_rating` | varchar(20) |  |  | Xếp loại nghiệm thu: EXCELLENT Xuất sắc; GOOD Khá; AVERAGE Trung bình; FAIL Không đạt. |
| 25 | `settled_cost` | numeric(18,0) |  |  | Kinh phí quyết toán thực tế (VNĐ). |
| 26 | `council` | varchar(1000) |  |  | Thành viên Hội đồng nghiệm thu. |
| 27 | `decision_no` | varchar(100) |  |  | Số quyết định công nhận kết quả; bắt buộc khi đạt. |
| 28 | `decision_date` | date |  |  | Ngày ký quyết định công nhận; bắt buộc khi đạt. |
| 29 | `decision_agency` | varchar(300) |  |  | Cơ quan ban hành quyết định. |
| 30 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ đăng ký đề tài (admin.org_unit). |
| 31 | `created_by_account_id` | uuid |  |  | Tài khoản cán bộ đăng ký đề tài (admin.account.id). |
| 32 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm. |
| 33 | `deleted_by_account_id` | uuid |  |  | Tài khoản thực hiện xóa (admin.account.id). |
| 34 | `delete_reason` | varchar(500) |  |  | Lý do xóa (không bắt buộc ở màn này). |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_research_topic_funding`: `(((funding_source IS NULL) OR ((funding_source) = ANY (ARRAY['STATE_BUDGET', 'SCIENCE_FUND', 'SPONSOR']))))`
- Ràng buộc `ck_research_topic_level`: `(((topic_level) = ANY (ARRAY['MINISTRY', 'DEPARTMENT', 'GRASSROOTS'])))`
- Ràng buộc `ck_research_topic_pct`: `(((progress_pct >= 0) AND (progress_pct <= 100)))`
- Ràng buộc `ck_research_topic_rating`: `(((accept_rating IS NULL) OR ((accept_rating) = ANY (ARRAY['EXCELLENT', 'GOOD', 'AVERAGE', 'FAIL']))))`
- Ràng buộc `ck_research_topic_status`: `(((overall_status) = ANY (ARRAY['RUNNING', 'WAITING_ACCEPTANCE', 'ACCEPTED', 'DELAYED', 'PAUSED'])))`
- Chỉ mục duy nhất `uq_research_topic_code`: `(upper((code)))`

<a id="bpbd-research-milestone"></a>

##### `bpbd.research_milestone`

Mốc tiến độ của đề tài nghiên cứu khoa học (kế hoạch và thực tế).

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính UUID v7. |
| 2 | `topic_id` | uuid | x |  | Đề tài (bpbd.research_topic). |
| 3 | `sort_order` | integer | x |  | Thứ tự mốc. |
| 4 | `label` | varchar(100) | x |  | Tên mốc, ví dụ "Mốc 1". |
| 5 | `content` | varchar(1000) | x |  | Nội dung công việc dự kiến. |
| 6 | `plan_from` | date | x |  | Kế hoạch - từ ngày. |
| 7 | `plan_to` | date | x |  | Kế hoạch - đến ngày. |
| 8 | `actual_start` | date |  |  | Bắt đầu thực tế. |
| 9 | `actual_end` | date |  |  | Kết thúc thực tế. |
| 10 | `status` | varchar(20) | x |  | Tình trạng mốc: NOT_STARTED Chưa thực hiện; RUNNING Đang triển khai; DONE Đã hoàn thành; LATE Trễ hạn. |
| 11 | `note` | varchar(1000) |  |  | Ghi chú công việc đã làm; bắt buộc ở mốc đang triển khai khi đề tài chậm hoặc tạm dừng. |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `research_milestone_topic_id_fkey`: `(topic_id)` → [`bpbd.research_topic`](#bpbd-research-topic) `(id)`
- Ràng buộc `ck_research_milestone_status`: `(((status) = ANY (ARRAY['NOT_STARTED', 'RUNNING', 'DONE', 'LATE'])))`
- Chỉ mục `ix_research_milestone_topic`: `(topic_id)`

<a id="bpbd-misc-content"></a>

##### `bpbd.misc_content`

Nội dung khác liên quan đến tập huấn, nghiên cứu khoa học - WebAdmin-077..081.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính UUID v7. |
| 2 | `code` | varchar(30) | x |  | Mã nội dung LQ-[NĂM]-[STT], hệ thống tự sinh. |
| 3 | `title` | varchar(500) | x |  | Tiêu đề nội dung/sự kiện. |
| 4 | `content_kind` | varchar(30) | x |  | Phân loại: URGENT_GUIDANCE Văn bản hướng dẫn đột xuất; FIELD_SURVEY Khảo sát thực địa; FOREIGN_REFERENCE Tài liệu tham khảo nước ngoài; OTHER Khác. |
| 5 | `event_date` | date | x |  | Ngày phát sinh/cập nhật. |
| 6 | `description` | varchar(4000) |  |  | Nội dung mô tả chi tiết. |
| 7 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ nhập (admin.org_unit). |
| 8 | `created_by_account_id` | uuid |  |  | Tài khoản cán bộ nhập (admin.account.id). |
| 9 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm. |
| 10 | `deleted_by_account_id` | uuid |  |  | Tài khoản thực hiện xóa (admin.account.id). |
| 11 | `delete_reason` | varchar(500) |  |  | Lý do xóa (không bắt buộc ở màn này). |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_misc_content_kind`: `(((content_kind) = ANY (ARRAY['URGENT_GUIDANCE', 'FIELD_SURVEY', 'FOREIGN_REFERENCE', 'OTHER'])))`
- Chỉ mục duy nhất `uq_misc_content_code`: `(code)`

#### 3.1.14. Quản lý tiếp công dân và giải quyết khiếu nại, tố cáo - `DKGD_TIEP_CONG_DAN`

Menu: Quản lý nghiệp vụ chuyên ngành.

| Bảng | Mô tả |
|---|---|
| [`bpbd.citizen_case`](#bpbd-citizen-case) | Hồ sơ tiếp công dân và giải quyết khiếu nại, tố cáo, kiến nghị, phản ánh - UC260, UC261, UC262. |

<a id="bpbd-citizen-case"></a>

##### `bpbd.citizen_case`

Hồ sơ tiếp công dân và giải quyết khiếu nại, tố cáo, kiến nghị, phản ánh - UC260, UC261, UC262.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính UUID v7. |
| 2 | `code` | varchar(30) | x |  | Mã hồ sơ tiếp công dân TCD-[NĂM]-[THÁNG]-[STT], STT đếm lại từ 0001 mỗi tháng [BR_TCD_01]. |
| 3 | `received_date` | date | x |  | Khối A - Ngày tiếp nhận; không lớn hơn ngày hiện tại. |
| 4 | `receipt_form` | varchar(20) | x |  | Khối A - Hình thức tiếp nhận: DIRECT Trực tiếp tại trụ sở; POST Qua bưu điện; EMAIL Qua email; PHONE Qua điện thoại; OTHER Khác. |
| 5 | `case_type` | varchar(20) | x |  | Khối A - Loại vụ việc: COMPLAINT Khiếu nại; DENUNCIATION Tố cáo; PETITION Kiến nghị; FEEDBACK Phản ánh; INFO_REQUEST Yêu cầu cung cấp thông tin. |
| 6 | `receiving_unit_id` | uuid |  |  | Khối A - Đơn vị tiếp nhận = đơn vị của cán bộ tiếp nhận (admin.org_unit). |
| 7 | `subject_type` | varchar(20) | x |  | Khối B - Loại đối tượng: INDIVIDUAL Cá nhân; ORGANIZATION Tổ chức. |
| 8 | `full_name` | varchar(255) |  |  | Khối B - Họ và tên công dân (cá nhân). |
| 9 | `id_number` | varchar(50) |  |  | Khối B - Số CMND/CCCD/Hộ chiếu (cá nhân); CCCD đúng 12 chữ số. |
| 10 | `birth_date` | date |  |  | Khối B - Ngày sinh (cá nhân). |
| 11 | `gender` | varchar(10) |  |  | Khối B - Giới tính, mã danh mục [DM_23]. |
| 12 | `id_issued_date` | date |  |  | Khối B - Ngày cấp định danh (cá nhân). |
| 13 | `org_name` | varchar(255) |  |  | Khối B - Tên tổ chức/doanh nghiệp. |
| 14 | `tax_code` | varchar(50) |  |  | Khối B - Mã số thuế / Số đăng ký doanh nghiệp, 10 hoặc 14 chữ số. |
| 15 | `legal_rep` | varchar(255) |  |  | Khối B - Người đại diện pháp luật của tổ chức. |
| 16 | `legal_rep_title` | varchar(100) |  |  | Khối B - Chức vụ người đại diện. |
| 17 | `phone` | varchar(20) |  |  | Khối B - Số điện thoại liên hệ. |
| 18 | `email` | varchar(100) |  |  | Khối B - Email nhận phản hồi. |
| 19 | `province_code` | varchar(20) |  |  | Khối B - Tỉnh/Thành phố [DM_13]. |
| 20 | `ward_code` | varchar(20) |  |  | Khối B - Phường/Xã [DM_15]. |
| 21 | `address` | varchar(500) |  |  | Khối B - Địa chỉ liên hệ / Thường trú. |
| 22 | `is_authorized` | boolean | x | false | Khối B - Có văn bản ủy quyền hợp pháp của bên liên quan. |
| 23 | `authorized_name` | varchar(255) |  |  | Khối B - Họ tên người được ủy quyền. |
| 24 | `authorized_id_number` | varchar(50) |  |  | Khối B - CMND/CCCD người được ủy quyền. |
| 25 | `registration_no` | varchar(50) |  |  | Khối C - Số đăng ký BPBĐ liên quan. |
| 26 | `contract_no` | varchar(50) |  |  | Khối C - Số hợp đồng bảo đảm. |
| 27 | `transaction_type` | varchar(100) |  |  | Khối C - Loại hình giao dịch. |
| 28 | `grantor` | varchar(255) |  |  | Khối C - Bên bảo đảm. |
| 29 | `secured_party` | varchar(255) |  |  | Khối C - Bên nhận bảo đảm. |
| 30 | `asset_description` | varchar(500) |  |  | Khối C - Tài sản bảo đảm mô tả. |
| 31 | `summary` | varchar(250) |  |  | Khối C - Tóm tắt nội dung yêu cầu, phản ánh. |
| 32 | `detail` | varchar(2000) |  |  | Khối C - Nội dung chi tiết vụ việc. |
| 33 | `legal_basis` | varchar(2000) |  |  | Khối C - Căn cứ pháp lý do công dân nêu. |
| 34 | `citizen_request` | varchar(2000) |  |  | Khối C - Yêu cầu cụ thể của công dân. |
| 35 | `assignee_id` | uuid |  |  | Khối D - Cán bộ được phân công xử lý (admin.account.id). |
| 36 | `process_status` | varchar(30) |  |  | Khối D - Trạng thái xử lý cán bộ chọn: NEW Mới tiếp nhận; PROCESSING Đang xử lý; AWAITING_SUPPLEMENT Chờ bổ sung hồ sơ; ANSWERED Đã trả lời. |
| 37 | `status` | varchar(30) | x |  | Trạng thái hồ sơ: DRAFT Lưu nháp; NEW; PROCESSING; AWAITING_SUPPLEMENT; ANSWERED Đã trả lời; TRANSFERRED Đã chuyển đơn; REJECTED Không thụ lý. Ba trạng thái cuối khóa hồ sơ. |
| 38 | `deadline` | date |  |  | Khối D - Thời hạn giải quyết theo luật định: Ngày tiếp nhận + 30/20/10 ngày theo Loại vụ việc [BR_TCD_02]. |
| 39 | `handling_type` | varchar(20) |  |  | Khối D - Phân loại nội dung xử lý: IN_SCOPE Thuộc thẩm quyền; TRANSFER Chuyển cơ quan khác; NOT_ACCEPTED Không đủ điều kiện thụ lý. |
| 40 | `conclusion` | varchar(20) |  |  | Kết quả - Kết luận giải quyết: ACCEPT_ALL; ACCEPT_PART; DISMISS Bác đơn; SUSPEND Đình chỉ. |
| 41 | `result_doc_no` | varchar(50) |  |  | Kết quả - Số văn bản kết quả. |
| 42 | `result_issued_date` | date |  |  | Kết quả - Ngày ban hành kết quả. |
| 43 | `result_summary` | varchar(2000) |  |  | Kết quả - Tóm tắt kết luận trả lời công dân. |
| 44 | `is_result_by_email` | boolean | x | true | Kết quả - Gửi kết quả qua Email. |
| 45 | `is_result_by_paper` | boolean | x | false | Kết quả - Gửi kết quả bản giấy. |
| 46 | `transfer_agency_id` | uuid |  |  | Chuyển đơn - Cơ quan được chuyển đến (admin.org_unit). |
| 47 | `transfer_doc_no` | varchar(50) |  |  | Chuyển đơn - Số văn bản chuyển đơn. |
| 48 | `refusal_reason` | varchar(2000) |  |  | Không thụ lý - Lý do từ chối thụ lý. |
| 49 | `supplement_content` | varchar(2000) |  |  | Chờ bổ sung - Nội dung yêu cầu bổ sung chi tiết. |
| 50 | `is_supplement_by_email` | boolean | x | true | Chờ bổ sung - Gửi Email tự động cho người dân. |
| 51 | `is_supplement_by_paper` | boolean | x | false | Chờ bổ sung - In Phiếu yêu cầu bổ sung hồ sơ (bản giấy). |
| 52 | `internal_note` | varchar(2000) |  |  | Ghi chú nội bộ cơ quan, không hiển thị cho người dân. |
| 53 | `is_confidential` | boolean | x | false | Bảo mật danh tính người tố cáo [BR_TCD_04]; chỉ có nghĩa khi Loại vụ việc là Tố cáo. |
| 54 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ lập hồ sơ (admin.org_unit). |
| 55 | `created_by_account_id` | uuid |  |  | Tài khoản cán bộ lập hồ sơ (admin.account.id). |
| 56 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm. |
| 57 | `deleted_by_account_id` | uuid |  |  | Tài khoản thực hiện xóa (admin.account.id). |
| 58 | `delete_reason` | varchar(500) |  |  | Lý do xóa bắt buộc nhập ở popup xác nhận xóa. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_citizen_case_status`: `(((status) = ANY (ARRAY['DRAFT', 'NEW', 'PROCESSING', 'AWAITING_SUPPLEMENT', 'ANSWERED', 'TRANSFERRED', 'REJECTED'])))`
- Ràng buộc `ck_citizen_case_subject`: `(((subject_type) = ANY (ARRAY['INDIVIDUAL', 'ORGANIZATION'])))`
- Ràng buộc `ck_citizen_case_type`: `(((case_type) = ANY (ARRAY['COMPLAINT', 'DENUNCIATION', 'PETITION', 'FEEDBACK', 'INFO_REQUEST'])))`
- Chỉ mục `ix_citizen_case_received`: `(received_date)`
- Chỉ mục duy nhất `uq_citizen_case_code`: `(code)`

#### 3.1.15. Nghiệp vụ chuyên ngành - tệp đính kèm dùng chung

Phân biệt hồ sơ chủ bằng cột owner_type (legal_draft, work_plan, legal_review, citizen_case).

| Bảng | Mô tả |
|---|---|
| [`bpbd.work_attachment`](#bpbd-work-attachment) | Tệp đính kèm của hồ sơ nghiệp vụ chuyên ngành BPBĐ (tham mưu, tiếp công dân), xếp theo ô của màn nhập. |

<a id="bpbd-work-attachment"></a>

##### `bpbd.work_attachment`

Tệp đính kèm của hồ sơ nghiệp vụ chuyên ngành BPBĐ (tham mưu, tiếp công dân), xếp theo ô của màn nhập.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính UUID v7. |
| 2 | `owner_type` | varchar(40) | x |  | Bảng sở hữu: legal_draft, work_plan, legal_review, citizen_case. |
| 3 | `owner_id` | uuid | x |  | Id hồ sơ sở hữu trong bảng owner_type. |
| 4 | `slot` | varchar(30) | x |  | Ô đính kèm trên màn nhập: MAIN, ORIGINAL, REVIEW_SHEET, REVIEW_REPORT, SUBMISSION, OUTPUT, OTHER, AUTHORIZATION, EVIDENCE, RESULT, TRANSFER, REFUSAL. |
| 5 | `file_id` | uuid | x |  | Tệp trên MinIO (admin.file_object). |
| 6 | `sort_order` | integer | x | 0 | Thứ tự hiển thị trong ô. |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `work_attachment_file_id_fkey`: `(file_id)` → [`admin.file_object`](#admin-file-object) `(id)`
- Chỉ mục `ix_work_attachment_owner`: `(owner_type, owner_id)`
- Chỉ mục `ixf_work_attachment_file_id`: `(file_id)`

### 3.2. Hỗ trợ người dùng (dùng chung BPBĐ và BTNN)

> FAQ và tư liệu VBQPPL dùng chung hai phân hệ, phân biệt bằng cột domain: menu HTND_* (BPBĐ) và BTNN_FAQ / BTNN_TU_LIEU_VBQPPL (BTNN). Cổng khách hàng gửi yêu cầu hỗ trợ ở KH_YC_HO_TRO.

#### 3.2.1. Quản lý yêu cầu hỗ trợ - `HTND_YEU_CAU`

| Bảng | Mô tả |
|---|---|
| [`support.support_request`](#support-support-request) | Yêu cầu hỗ trợ khách hàng - UC266, UC267 |
| [`support.support_request_file`](#support-support-request-file) | Tệp đính kèm của yêu cầu hỗ trợ, tối đa 3 tệp mỗi yêu cầu |
| [`support.support_request_reply`](#support-support-request-reply) | Từng lần cán bộ phản hồi một yêu cầu hỗ trợ |

<a id="support-support-request"></a>

##### `support.support_request`

Yêu cầu hỗ trợ khách hàng - UC266, UC267

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `code` | varchar(50) | x |  | Mã yêu cầu hệ thống tự sinh, khách dùng để tra cứu lại. |
| 3 | `domain` | varchar(20) | x | 'BPBD' | Phân hệ nghiệp vụ của yêu cầu: BPBD hay BTNN. |
| 4 | `receiving_unit` | varchar(255) | x |  | Đơn vị được đề nghị tiếp nhận, theo lựa chọn của khách. |
| 5 | `requester_name` | varchar(200) | x |  | Họ tên người gửi yêu cầu. |
| 6 | `requester_email` | varchar(200) | x |  | Email nhận trả lời - khách vãng lai cũng gửi được nên đây là đường liên hệ duy nhất. |
| 7 | `account_id` | uuid |  |  | Trống = khách vãng lai, không tra cứu lại được |
| 8 | `priority` | varchar(20) | x | 'LOW' | Mức ưu tiên do khách chọn. |
| 9 | `title` | varchar(200) | x |  | Tiêu đề yêu cầu. |
| 10 | `content` | varchar(2000) | x |  | Nội dung yêu cầu. |
| 11 | `status` | varchar(30) | x | 'PENDING' | Trạng thái xử lý: mới, đã phân công, đã trả lời, đề nghị làm rõ, hoàn thành. |
| 12 | `rating` | varchar(20) |  |  | Mức hài lòng khách chấm sau khi được trả lời. |
| 13 | `rating_comment` | varchar(2000) |  |  | Nhận xét kèm theo khi khách chấm điểm. |
| 14 | `rated_at` | timestamptz |  |  | Thời điểm khách chấm điểm. |
| 15 | `assigned_to` | varchar(255) |  |  | Tên cán bộ được phân công - chép lại để hiện trên lưới khỏi join. |
| 16 | `assigned_at` | timestamptz |  |  | Thời điểm phân công gần nhất. |
| 17 | `completed_at` | timestamptz |  |  | Thời điểm chuyển sang hoàn thành. |
| 18 | `receiving_unit_code` | varchar(50) |  |  | Mã đơn vị tiếp nhận (giá trị SUPPORT_UNIT): mã đơn vị Cục G15.12 hoặc mã trung tâm [DM_08]; cán bộ chỉ thấy yêu cầu của đơn vị mình |
| 19 | `assigned_to_account_id` | uuid |  |  | admin.account.id của cán bộ được phân công - đây mới là khóa thật, assigned_to chỉ để hiển thị. |
| 20 | `assign_note` | varchar(1000) |  |  | Nội dung chỉ đạo của lãnh đạo khi phân công |
| 21 | `unassign_reason` | varchar(1000) |  |  | Lý do hủy phân công, bắt buộc nhập khi thu hồi việc của một cán bộ. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `support_request_code_key`: `(code)`
- Ràng buộc `ck_sr_domain`: `(((domain) = ANY (ARRAY['BPBD', 'BTNN'])))`
- Ràng buộc `ck_sr_priority`: `(((priority) = ANY (ARRAY['LOW', 'MEDIUM', 'HIGH'])))`
- Ràng buộc `ck_sr_rating`: `(((rating IS NULL) OR ((rating) = ANY (ARRAY['SATISFIED', 'UNSATISFIED', 'OTHER']))))`
- Ràng buộc `ck_sr_rating_comment`: `(((rating IS NULL) OR ((rating) = 'SATISFIED') OR (rating_comment IS NOT NULL)))`
- Ràng buộc `ck_sr_status`: `(((status) = ANY (ARRAY['PENDING', 'PROCESSING', 'CLARIFY', 'COMPLETED', 'CANCELLED'])))`
- Chỉ mục `idx_sr_account`: `(account_id, created_at DESC)`
- Chỉ mục `idx_sr_assignee`: `(assigned_to_account_id, created_at DESC)`
- Chỉ mục `idx_sr_status`: `(status, created_at DESC)`
- Chỉ mục `idx_sr_unit`: `(receiving_unit_code, status, created_at DESC)`

<a id="support-support-request-file"></a>

##### `support.support_request_file`

Tệp đính kèm của yêu cầu hỗ trợ, tối đa 3 tệp mỗi yêu cầu

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `request_id` | uuid | x |  | Yêu cầu hỗ trợ chứa tệp này. |
| 3 | `reply_id` | uuid |  |  | Lượt trả lời chứa tệp. NULL nghĩa là tệp do KHÁCH gửi kèm yêu cầu gốc. |
| 4 | `file_id` | uuid | x |  | admin.file_object chứa tệp thật. |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `support_request_file_reply_id_fkey`: `(reply_id)` → [`support.support_request_reply`](#support-support-request-reply) `(id)`
- Khóa ngoại `support_request_file_request_id_fkey`: `(request_id)` → [`support.support_request`](#support-support-request) `(id)`
- Chỉ mục `idx_sr_file_request`: `(request_id)`
- Chỉ mục `ixf_support_request_file_reply_id`: `(reply_id)`

<a id="support-support-request-reply"></a>

##### `support.support_request_reply`

Từng lần cán bộ phản hồi một yêu cầu hỗ trợ

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `request_id` | uuid | x |  | Yêu cầu hỗ trợ được trả lời. |
| 3 | `seq` | integer | x |  | Thứ tự lượt trao đổi trong cùng một yêu cầu. |
| 4 | `responder_name` | varchar(255) | x |  | Tên cán bộ trả lời. |
| 5 | `responder_dept` | varchar(255) |  |  | Đơn vị của cán bộ trả lời. |
| 6 | `content` | varchar(2000) | x |  | Nội dung trả lời hoặc đề nghị làm rõ. |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_sr_reply_seq`: `(request_id, seq)`
- Khóa ngoại `support_request_reply_request_id_fkey`: `(request_id)` → [`support.support_request`](#support-support-request) `(id)`

#### 3.2.2. Quản lý câu hỏi và trả lời thường gặp - `HTND_FAQ`

Cùng bảng với BTNN_FAQ.

| Bảng | Mô tả |
|---|---|
| [`support.faq`](#support-faq) | Câu hỏi thường gặp - UC280 (BPBĐ) và UC513 (BTNN) |

<a id="support-faq"></a>

##### `support.faq`

Câu hỏi thường gặp - UC280 (BPBĐ) và UC513 (BTNN)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `domain` | varchar(20) | x |  | Phân hệ sở hữu bản ghi: BPBD (đăng ký biện pháp bảo đảm) hoặc BTNN (bồi thường nhà nước) |
| 3 | `question` | varchar(1000) | x |  | Nội dung câu hỏi thường gặp - §4.3.3.8.5.2 quy định Text(1000) |
| 4 | `answer` | text | x |  | Nội dung trả lời đầy đủ; danh sách chỉ hiện 200 ký tự đầu |
| 5 | `sort_order` | integer | x | 0 | Thứ tự hiện trên cổng. |
| 6 | `is_active` | boolean | x | true | Còn hiệu lực hay không. Khác is_deleted: bản ghi tắt vẫn hiện trong danh sách quản trị, chỉ không dùng được ở nghiệp vụ. |
| 7 | `topic_group` | varchar(100) |  |  | Nhóm chủ đề, tham chiếu danh mục FAQ_TOPIC |
| 8 | `tags` | varchar(500) |  |  | Từ khóa phân loại, ngăn bằng dấu phẩy. |
| 9 | `deleted_by` | varchar(100) |  |  | Người xóa (tên đăng nhập thực hiện xóa mềm, BR-DEL-001) |
| 10 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm (BR-DEL-001) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_faq_domain`: `(((domain) = ANY (ARRAY['BPBD', 'BTNN'])))`
- Chỉ mục `idx_faq_domain`: `(domain, is_active, created_at DESC)`

#### 3.2.3. Quản lý thông tin tư liệu VBQPPL - `HTND_VBQPPL`

Cùng bảng với BTNN_TU_LIEU_VBQPPL.

| Bảng | Mô tả |
|---|---|
| [`support.legal_document`](#support-legal-document) | Văn bản quy phạm pháp luật tra cứu công khai - UC536 |

<a id="support-legal-document"></a>

##### `support.legal_document`

Văn bản quy phạm pháp luật tra cứu công khai - UC536

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `domain` | varchar(20) | x |  | Phân hệ sở hữu bản ghi: BPBD (đăng ký biện pháp bảo đảm) hoặc BTNN (bồi thường nhà nước) |
| 3 | `doc_no` | varchar(100) | x |  | Số hiệu văn bản pháp quy - §4.3.3.7.5.2 quy định String(100) |
| 4 | `issued_date` | date | x |  | Ngày ban hành. |
| 5 | `effective_date` | date |  |  | Ngày có hiệu lực - khác ngày ban hành. |
| 6 | `issuer` | varchar(255) | x |  | Cơ quan ban hành - ô lọc dựng từ chính các giá trị đang có |
| 7 | `summary` | text |  |  | Trích yếu nội dung. |
| 8 | `file_id` | uuid |  |  | admin.file_object chứa toàn văn văn bản. |
| 9 | `is_active` | boolean | x | true | Còn hiệu lực hay không. Khác is_deleted: bản ghi tắt vẫn hiện trong danh sách quản trị, chỉ không dùng được ở nghiệp vụ. |
| 10 | `title` | varchar(500) | x |  | Tên văn bản; `summary` là trích yếu nội dung |
| 11 | `doc_type` | varchar(50) |  |  | Loại văn bản (luật, nghị định, thông tư...). |
| 12 | `signer` | varchar(255) |  |  | Người ký ban hành (dữ liệu cũ; đặc tả 19/10 không còn ô này trên màn hình). |
| 13 | `signer_title` | varchar(255) |  |  | Chức danh người ký (dữ liệu cũ; đặc tả 19/10 không còn ô này trên màn hình). |
| 14 | `tags` | varchar(500) |  |  | Từ khóa phân loại, ngăn bằng dấu phẩy - phục vụ tìm kiếm ở cổng. |
| 15 | `validity_status` | varchar(20) | x | 'IN_FORCE' | Tình trạng hiệu lực pháp lý: IN_FORCE Còn hiệu lực, EXPIRED Hết hiệu lực, AMENDED Bị sửa đổi bổ sung |
| 16 | `deleted_by` | varchar(100) |  |  | Người xóa (tên đăng nhập thực hiện xóa mềm, BR-DEL-001) |
| 17 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm (BR-DEL-001) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_legal_doc_domain`: `(((domain) = ANY (ARRAY['BPBD', 'BTNN'])))`
- Ràng buộc `ck_legal_doc_validity`: `(((validity_status) = ANY ((ARRAY['IN_FORCE', 'EXPIRED', 'AMENDED']))))`
- Chỉ mục `idx_legal_doc_domain`: `(domain, is_active, issued_date DESC)`
- Chỉ mục `idx_legal_doc_domain_validity`: `(domain, validity_status, issued_date DESC)`

#### 3.2.4. Tệp đính kèm FAQ / VBQPPL

| Bảng | Mô tả |
|---|---|
| [`support.resource_file`](#support-resource-file) | Tệp đính kèm của FAQ và tư liệu VBQPPL |

<a id="support-resource-file"></a>

##### `support.resource_file`

Tệp đính kèm của FAQ và tư liệu VBQPPL

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `owner_type` | varchar(20) | x |  | Loại tư liệu sở hữu tệp: FAQ hay văn bản QPPL. |
| 3 | `owner_id` | uuid | x |  | Khóa chính của tư liệu sở hữu tệp. |
| 4 | `kind` | varchar(20) | x | 'DOC' | Vai trò của tệp: toàn văn hay tài liệu đính kèm. |
| 5 | `file_id` | uuid | x |  | admin.file_object chứa tệp thật. |
| 6 | `doc_name` | varchar(255) |  |  | Tên tài liệu do cán bộ nhập ở bảng tài liệu; NULL với tệp nạp theo cách cũ. |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_res_file_kind`: `(((kind) = ANY (ARRAY['DOC', 'MEDIA'])))`
- Ràng buộc `ck_res_file_owner`: `(((owner_type) = ANY (ARRAY['FAQ', 'LEGAL_DOC'])))`
- Chỉ mục `idx_res_file_owner`: `(owner_type, owner_id)`

### 3.3. Bồi thường nhà nước (BTNN)

#### 3.3.1. Hồ sơ vụ việc - lõi dùng chung

Dùng chung cho Tiếp nhận yêu cầu, Xác định cơ quan giải quyết, Giải quyết YCBT, Theo dõi vụ việc tại Tòa án và Tra cứu vụ việc. Loại vụ việc phân biệt bằng claim.request_type.

| Bảng | Mô tả |
|---|---|
| [`btnn.claim`](#btnn-claim) | Vụ việc yêu cầu bồi thường nhà nước - gốc của khối BTNN |
| [`btnn.claim_attachment`](#btnn-claim-attachment) | Thành phần hồ sơ của vụ việc YCBT |
| [`btnn.claim_damage`](#btnn-claim-damage) | Khoản thiệt hại của vụ việc, một dòng cho mỗi loại thiệt hại DM_27 |
| [`btnn.claim_handler`](#btnn-claim-handler) | Cán bộ được Thủ trưởng cử giải quyết hồ sơ khi thụ lý; từ lúc có dòng ở đây, hồ sơ chỉ hiện với các cán bộ này (SRS 4.3.3.1 quy tắc cử người giải quyết) |
| [`btnn.claim_collaborator`](#btnn-claim-collaborator) | Cán bộ phối hợp của hồ sơ do Lãnh đạo chỉ định khi Phân công cán bộ; thu hồi phân công thì xóa |
| [`btnn.claim_supplement_request`](#btnn-claim-supplement-request) | Lịch sử yêu cầu bổ sung hồ sơ bồi thường - mỗi lần gửi hoặc in Phiếu là một dòng, không ghi đè |
| [`btnn.claim_verification_round`](#btnn-claim-verification-round) | Mỗi lần Lưu kết quả xác minh / Hoàn thành xác minh ghi thêm một dòng, không ghi đè (SRS 4.3.3.1 xác minh thiệt hại nhiều lần) |
| [`btnn.claim_redo`](#btnn-claim-redo) | Mỗi lần Giải quyết lại vụ việc có Quyết định giải quyết bồi thường bị hủy (SRS GQ YCBT 4.3.3.1.23): bước được đưa về, lý do, căn cứ là Quyết định hủy và bản chụp dữ liệu bước làm lại (kết quả thương lượng, cán bộ được cử) chuyển sang chỉ đọc |

<a id="btnn-claim"></a>

##### `btnn.claim`

Vụ việc yêu cầu bồi thường nhà nước - gốc của khối BTNN

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  |  |
| 2 | `claim_code` | varchar(50) | x |  | Mã hồ sơ của phân hệ xử lý: XD-yyyy-nnn (Xác định CQGQBT), BT-yyyy-nnn (Giải quyết YCBT), HT-yyyy-nnn (Xem xét hoàn trả); hồ sơ cũ còn mã VVBT-/YCXD-/XDCQ-/PHDD- |
| 3 | `case_name` | varchar(255) | x |  |  |
| 4 | `status` | varchar(50) | x | 'CHO_TIEP_NHAN' | Trạng thái vụ việc, tham chiếu danh mục DM_24 |
| 5 | `receipt_form` | varchar(50) |  |  |  |
| 6 | `received_at` | timestamptz |  |  |  |
| 7 | `accepted_at` | timestamptz |  |  |  |
| 8 | `handling_unit_id` | uuid |  |  |  |
| 9 | `handling_officer_id` | uuid |  |  |  |
| 10 | `requester_name` | varchar(255) |  |  |  |
| 11 | `requester_role` | varchar(50) |  |  | Tư cách người yêu cầu, tham chiếu DM_26 |
| 12 | `requester_id_doc_type` | varchar(50) |  |  |  |
| 13 | `requester_id_doc_no` | varchar(50) |  |  |  |
| 14 | `requester_phone` | varchar(20) |  |  |  |
| 15 | `requester_email` | varchar(255) |  |  |  |
| 16 | `requester_country_code` | varchar(10) |  | 'VN' |  |
| 17 | `requester_province_code` | varchar(100) |  |  | Mã Tỉnh/Thành phố khi Quốc gia là Việt Nam; tên tự nhập khi là quốc gia khác |
| 18 | `requester_ward_code` | varchar(100) |  |  | Mã Phường/Xã khi Quốc gia là Việt Nam; tên tự nhập khi là quốc gia khác |
| 19 | `requester_address` | varchar(500) |  |  |  |
| 20 | `victim_name` | varchar(255) |  |  | Người bị thiệt hại; khác người yêu cầu khi là thừa kế hoặc được ủy quyền |
| 21 | `victim_id_doc_no` | varchar(50) |  |  | Số giấy tờ thân nhân của người bị thiệt hại |
| 22 | `victim_address` | varchar(500) |  |  | Địa chỉ chi tiết của người bị thiệt hại |
| 23 | `damage_field` | varchar(50) |  |  | Lĩnh vực gây thiệt hại: quản lý hành chính, tố tụng, thi hành án |
| 24 | `court_judgment_no` | varchar(100) |  |  |  |
| 25 | `court_judgment_date` | date |  |  |  |
| 26 | `requested_amount` | numeric(18,0) |  |  |  |
| 27 | `agreed_amount` | numeric(18,0) |  |  | Tổng số tiền bồi thường thống nhất sau thương lượng |
| 28 | `advance_requested` | boolean | x | false | Hồ sơ có kèm yêu cầu tạm ứng kinh phí - sinh Đề nghị tạm ứng khi thụ lý |
| 29 | `negotiation_result` | varchar(50) |  |  |  |
| 30 | `recipient_name` | varchar(255) |  |  |  |
| 31 | `recipient_id_doc_no` | varchar(50) |  |  |  |
| 32 | `recipient_address` | varchar(500) |  |  |  |
| 33 | `payment_method` | varchar(50) |  |  |  |
| 34 | `bank_account_no` | varchar(50) |  |  |  |
| 35 | `bank_account_name` | varchar(255) |  |  |  |
| 36 | `bank_name` | varchar(255) |  |  |  |
| 37 | `bank_branch` | varchar(255) |  |  |  |
| 38 | `request_type` | varchar(50) |  |  | Loại yêu cầu [DM_54]; riêng VU_VIEC_TOA_AN là vụ việc tại Tòa án (không thuộc DM_54, chỉ màn Theo dõi vụ việc tại Tòa án dùng) |
| 39 | `received_by_id` | uuid |  |  | admin.account.id của cán bộ tiếp nhận - căn cứ mở khóa nút Cập nhật/Xóa ở màn Tiếp nhận |
| 40 | `received_unit_code` | varchar(50) |  |  | Đơn vị làm việc của cán bộ tiếp nhận (mã Trung tâm DM_08, không có thì mã Phòng ban, không có thì mã Đơn vị) - phạm vi dữ liệu của lưới |
| 41 | `requester_gender` | varchar(20) |  |  | Giới tính người yêu cầu, tham chiếu danh mục DM_23 |
| 42 | `requester_dob` | date |  |  |  |
| 43 | `requester_id_doc_date` | date |  |  |  |
| 44 | `requester_id_doc_place` | varchar(255) |  |  | Nơi cấp giấy tờ thân nhân của người yêu cầu |
| 45 | `damage_act` | text |  |  | Hành vi gây thiệt hại của người thi hành công vụ - cột "Hành vi gây thiệt hại" trên lưới |
| 46 | `result_delivery_method` | varchar(50) |  |  | Hình thức nhận kết quả giải quyết, tham chiếu danh mục [RESULT_DELIVERY]; điện tử thì Email bắt buộc |
| 47 | `agency_legal_basis` | text |  |  | Căn cứ pháp lý xác định thẩm quyền - Điều 40 Luật TNBTCNN 2017 |
| 48 | `settling_agency_id` | uuid |  |  | admin.org_unit.id của cơ quan được chỉ định giải quyết. KHÁC handling_unit_id: cột kia là đơn vị thụ lý chốt ở bước thụ lý, cột này là KẾT QUẢ của bước xác định thẩm quyền |
| 49 | `settling_agency_name` | varchar(255) |  |  | Tên cơ quan được chỉ định, chụp lại lúc xác định để vết không đổi khi đơn vị đổi tên |
| 50 | `agency_reason` | text |  |  |  |
| 51 | `agency_decision_file_id` | uuid |  |  |  |
| 52 | `determined_at` | timestamptz |  |  |  |
| 53 | `determined_by_id` | uuid |  |  |  |
| 54 | `rejection_reason` | text |  |  |  |
| 55 | `rejection_file_id` | uuid |  |  |  |
| 56 | `supplement_content` | text |  |  | Nội dung yêu cầu bổ sung. Là trường DÙNG CHUNG cho màn chi tiết và Phiếu in, không tách bản sao |
| 57 | `supplement_due_date` | date |  |  | Thời hạn bổ sung in trên Phiếu hướng dẫn; mặc định đề xuất ngày hiện tại + 15 ngày |
| 58 | `supplement_printed_at` | timestamptz |  |  |  |
| 59 | `derived_claim_id` | uuid |  |  | btnn.claim.id của hồ sơ YCBT đã khởi tạo liên thông; NULL là chưa khởi tạo |
| 60 | `resolution_scope` | varchar(50) |  |  | Loại yêu cầu giải quyết bồi thường [RESOLUTION_SCOPE]: quyết định MH02 bày khối tiền, khối danh dự hay cả hai |
| 61 | `legal_status` | varchar(50) |  |  | Tình trạng pháp lý hồ sơ [LEGAL_STATUS]; đã có bản án thì hồ sơ nhảy thẳng sang Chờ thực thi |
| 62 | `verdict_source` | varchar(50) |  |  | Nguồn phát sinh bản án [VERDICT_SOURCE] |
| 63 | `lawsuit_case` | varchar(50) |  |  | Trường hợp khởi kiện [LAWSUIT_CASE] |
| 64 | `origin_claim_id` | uuid |  |  | btnn.claim.id của vụ việc YCBT GỐC liên quan khi khởi kiện theo điểm b khoản 1 Điều 52 |
| 65 | `no_origin_claim` | boolean | x | false | Hồ sơ gốc không có trên hệ thống; khi đó ba cột origin_doc_* là căn cứ thay thế |
| 66 | `origin_doc_no` | varchar(100) |  |  |  |
| 67 | `origin_doc_date` | date |  |  |  |
| 68 | `origin_agency_name` | varchar(255) |  |  |  |
| 69 | `agency_case_id` | uuid |  |  | btnn.claim.id của hồ sơ Xác định cơ quan đã liên kết - chiều ngược của derived_claim_id |
| 70 | `incident_province_code` | varchar(100) |  |  |  |
| 71 | `incident_ward_code` | varchar(100) |  |  |  |
| 72 | `incident_address` | varchar(500) |  |  | Địa chỉ nơi XẢY RA THIỆT HẠI; khác requester_address là nơi cư trú của người yêu cầu |
| 73 | `request_doc_date` | date |  |  |  |
| 74 | `applicable_law` | varchar(50) |  |  | Pháp luật áp dụng để giải quyết bồi thường [APPLICABLE_LAW]; phục vụ Mẫu số 01 Thông tư 08/2019/TT-BTP |
| 75 | `victim_status` | varchar(50) |  |  | Trạng thái người bị thiệt hại [DM_59] |
| 76 | `causal_relation` | text |  |  |  |
| 77 | `advance_mental_amount` | numeric(18,0) |  |  | Tạm ứng thiệt hại tinh thần; [BR-VAL-013] buộc nhỏ hơn mức yêu cầu của mục thiệt hại tinh thần |
| 78 | `advance_mental_file_id` | uuid |  |  |  |
| 79 | `advance_other_name` | varchar(255) |  |  |  |
| 80 | `advance_other_amount` | numeric(18,0) |  |  | Tạm ứng thiệt hại khác tính được ngay; [BR-VAL-014] không vượt quá tổng các mục còn lại (trừ nhóm V. Thiệt hại về tinh thần) |
| 81 | `advance_other_file_id` | uuid |  |  |  |
| 82 | `cash_receipt_no` | varchar(50) |  |  |  |
| 83 | `honour_requested` | boolean | x | false |  |
| 84 | `honour_direct_apology` | boolean | x | false |  |
| 85 | `honour_press` | boolean | x | false |  |
| 86 | `honour_other_requested` | boolean | x | false |  |
| 87 | `honour_other_content` | text |  |  |  |
| 88 | `assignee_name` | varchar(255) |  |  | Cán bộ được cử giải quyết - lãnh đạo gõ tay, không chọn từ danh sách tài khoản hệ thống |
| 89 | `assignee_position` | varchar(255) |  |  |  |
| 90 | `assignee_email` | varchar(255) |  |  |  |
| 91 | `assignee_unit_id` | uuid |  |  |  |
| 92 | `refusal_basis` | varchar(50) |  |  | Căn cứ từ chối thụ lý [REFUSAL_BASIS] |
| 93 | `refusal_reason` | text |  |  |  |
| 94 | `due_date` | date |  |  | Hạn xử lý tính bằng WorkingDayService; không tự cộng ngày để khỏi rơi vào ngày lễ |
| 95 | `verification_extension` | text |  |  | Nội dung chữ của thỏa thuận kéo dài xác minh: dữ liệu cũ nhập tay; lần lưu mới ghi bản tóm tắt "Từ ngày ... đến ngày ..." từ hai cột ngày cho báo cáo TT08 |
| 96 | `verification_note` | text |  |  |  |
| 97 | `verified_at` | timestamptz |  |  |  |
| 98 | `negotiation_planned_at` | timestamptz |  |  |  |
| 99 | `negotiation_planned_venue` | varchar(255) |  |  |  |
| 100 | `negotiation_planned_members` | varchar(500) |  |  |  |
| 101 | `negotiation_actual_at` | timestamptz |  |  |  |
| 102 | `negotiation_venue` | varchar(255) |  |  |  |
| 103 | `negotiation_members` | varchar(500) |  |  |  |
| 104 | `negotiation_requester_note` | text |  |  |  |
| 105 | `negotiation_settler_note` | text |  |  |  |
| 106 | `negotiation_finance_note` | text |  |  |  |
| 107 | `negotiation_agreement` | text |  |  |  |
| 108 | `interrupt_type` | varchar(50) |  |  | Loại quyết định gián đoạn [INTERRUPT_TYPE]; mã trùng mã trạng thái [DM_24] đích |
| 109 | `interrupt_issuing_unit_id` | uuid |  |  |  |
| 110 | `interrupt_doc_no` | varchar(50) |  |  |  |
| 111 | `interrupt_doc_date` | date |  |  |  |
| 112 | `interrupt_start_date` | date |  |  |  |
| 113 | `interrupt_end_date` | date |  |  |  |
| 114 | `interrupt_reason` | text |  |  |  |
| 115 | `interrupt_auto` | boolean | x | false | TRUE khi hệ thống tự đình chỉ do Quyết định GQBT bị hủy - khối 9 khi đó ở chế độ chỉ đọc |
| 116 | `interrupt_prev_status` | varchar(50) |  |  | Trạng thái trước khi hoãn/tạm đình chỉ - căn cứ khôi phục khi Tiếp tục giải quyết |
| 117 | `resume_doc_no` | varchar(50) |  |  |  |
| 118 | `resume_doc_date` | date |  |  |  |
| 119 | `resume_reason` | text |  |  |  |
| 120 | `executed_at` | timestamptz |  |  |  |
| 121 | `execution_note` | text |  |  |  |
| 122 | `report_notice_date` | date |  |  |  |
| 123 | `report_source` | varchar(50) |  |  | Nguồn thụ lý thống kê [REPORT_SOURCE] - Mẫu số 01/03 Thông tư 08/2019/TT-BTP |
| 124 | `report_period_type` | varchar(50) |  |  | Vụ việc phát sinh trong kỳ hay kỳ trước chuyển sang [REPORT_PERIOD] |
| 125 | `report_effective_doc_type` | varchar(50) |  |  | Loại văn bản làm phát sinh hiệu lực bồi thường [REPORT_EFFECTIVE_DOC] |
| 126 | `report_effective_date` | date |  |  |  |
| 127 | `report_effective_amount` | numeric(18,0) |  |  |  |
| 128 | `report_suspend_type` | varchar(50) |  |  | Phân loại đình chỉ phục vụ thống kê [REPORT_SUSPEND_TYPE]; KHÁC interrupt_type là loại quyết định nghiệp vụ |
| 129 | `report_agency_paid_amount` | numeric(18,0) |  |  |  |
| 130 | `report_court_paid_amount` | numeric(18,0) |  |  |  |
| 131 | `report_note` | varchar(500) |  |  |  |
| 132 | `victim_dob` | date |  |  | Ngày sinh người bị thiệt hại - khối chỉ hiện khi Tư cách người yêu cầu khác Người bị thiệt hại |
| 133 | `victim_id_doc_type` | varchar(50) |  |  | Loại giấy tờ thân nhân của người bị thiệt hại [DM_10] |
| 134 | `victim_province_code` | varchar(100) |  |  | Tỉnh/Thành phố của người bị thiệt hại - mã đơn vị hành chính [DM_13] |
| 135 | `victim_ward_name` | varchar(100) |  |  | Phường/Xã của người bị thiệt hại, nhập tự do |
| 136 | `transfer_content` | varchar(2000) |  |  | Nội dung chuyển xử lý khi Chuyển CQGQBT - ghi ở cả hồ sơ xác định lẫn hồ sơ YCBT sinh ra |
| 137 | `transferred_at` | timestamptz |  |  | Thời điểm Chuyển CQGQBT (chỉ hồ sơ xác định) |
| 138 | `transferred_by_id` | uuid |  |  | admin.account.id của cán bộ chủ trì đã Chuyển CQGQBT |
| 139 | `court_accepted_date` | date |  |  | Vụ việc Tòa án: Ngày thụ lý |
| 140 | `court_origin` | varchar(50) |  |  | Vụ việc Tòa án: Nguồn phát sinh bản án - DIEU_52_K1, DIEU_52_K2, DIEU_55 |
| 141 | `court_filing_case` | varchar(50) |  |  | Vụ việc Tòa án: Trường hợp khởi kiện - DA_YEU_CAU_CQ, KHOI_KIEN_THANG, KET_HOP_TO_TUNG |
| 142 | `related_claim_id` | uuid |  |  | Vụ việc liên quan: Court - vụ việc tiền/danh dự cùng một đơn; YCBT - liên kết 2 chiều BT- và PHDD- tách từ yêu cầu cả hai |
| 143 | `respondent_unit_id` | uuid |  |  | Vụ việc Tòa án: Cơ quan bị khởi kiện = đơn vị gốc trên cây Cơ cấu tổ chức của cán bộ thêm mới (admin.org_unit.id) |
| 144 | `respondent_unit_name` | varchar(255) |  |  | Tên Cơ quan bị khởi kiện, chụp lại lúc thêm mới |
| 145 | `victim_gender` | varchar(20) |  |  | Giới tính người bị thiệt hại [DM_23] |
| 146 | `victim_phone` | varchar(20) |  |  | Số điện thoại liên hệ của người bị thiệt hại |
| 147 | `victim_email` | varchar(255) |  |  | Thư điện tử của người bị thiệt hại |
| 148 | `victim_id_doc_date` | date |  |  | Ngày cấp giấy tờ thân nhân của người bị thiệt hại |
| 149 | `victim_id_doc_place` | varchar(255) |  |  | Nơi cấp giấy tờ thân nhân của người bị thiệt hại |
| 150 | `victim_country_code` | varchar(10) |  |  | Quốc gia của người bị thiệt hại [DM_09] |
| 151 | `transfer_unit_id` | uuid |  |  | Cơ quan tiếp nhận được chọn trên cây đơn vị khi Chuyển CQGQBT - admin.org_unit.id (chỉ hồ sơ Xác định CQGQBT đã chuyển) |
| 152 | `notice_method` | varchar(30) |  |  | Phương thức đề nghị nhận thông báo về việc giải quyết yêu cầu bồi thường: CONG_DVC (Cổng Dịch vụ công quốc gia hoặc VNeID), PT_DIEN_TU_KHAC (phương tiện điện tử khác), TRUC_TIEP, BUU_CHINH, THU_DIEN_TU |
| 153 | `notice_contact` | varchar(500) |  |  | Địa chỉ, đầu mối nhận thông báo tương ứng phương thức đã chọn (số định danh/SĐT/TK Cổng DVC, địa chỉ bưu chính, email) |
| 154 | `no_accept_reason_code` | varchar(20) |  |  | Lý do không thụ lý [DM_55] KTL_01..07 - ghi lúc trình Nội dung trình Không thụ lý, hồ sơ cũ suy theo nội dung lý do đã nhập |
| 155 | `no_accept_explain` | text |  |  | Diễn giải lý do không thụ lý (không bắt buộc) - đưa vào văn bản Mẫu 04/BTNN |
| 156 | `transfer_from_claim_id` | uuid |  |  | Hồ sơ YCBT gốc đã Chuyển CQGQBT sang hồ sơ này - chiều ngược của derived_claim_id |
| 157 | `transfer_from_unit_name` | varchar(255) |  |  | Tên cơ quan giải quyết đã chuyển hồ sơ sang cơ quan hiện tại |
| 158 | `supplement_doc_no` | varchar(50) |  |  | Số văn bản yêu cầu bổ sung đã phát hành (bước Phát hành văn bản sau khi Lãnh đạo duyệt) |
| 159 | `supplement_doc_date` | date |  |  | Ngày văn bản yêu cầu bổ sung đã phát hành |
| 160 | `supplement_issued_at` | timestamptz |  |  | Thời điểm cán bộ chủ trì phát hành văn bản yêu cầu bổ sung |
| 161 | `supplement_issued_by` | uuid |  |  | Cán bộ phát hành văn bản yêu cầu bổ sung - admin.account.id |
| 162 | `supplement_issue_note` | varchar(1000) |  |  | Ghi chú khi phát hành văn bản yêu cầu bổ sung |
| 163 | `negotiation_participation` | varchar(40) |  |  | Tình trạng tham gia thương lượng [NEGOTIATION_ATTEND]: TU_CHOI, TU_CHOI_GIAY_MOI_2_LAN, VANG_MAT_2_LAN, DONG_Y |
| 164 | `negotiation_reason` | text |  |  | Lý do / Diễn giải chi tiết khi KHÔNG tiến hành thương lượng (ba tình trạng đầu) |
| 165 | `negotiation_other_requests` | text |  |  | Các yêu cầu khác nêu tại buổi thương lượng (Đồng ý thương lượng) |
| 166 | `negotiation_updated_at` | timestamptz |  |  | Thời điểm cập nhật kết quả thương lượng |
| 167 | `negotiation_updated_by` | uuid |  |  | Người cập nhật kết quả thương lượng - admin.account.id |
| 168 | `negotiation_participants` | jsonb |  |  | Thành phần tham gia thương lượng theo mô hình cũ {fullName, position, unit}: chỉ để đọc kết quả lưu trước SRS 30/10, lần lưu mới ghi negotiation_agency_members và negotiation_party_members |
| 169 | `settling_system_unit_id` | uuid |  |  | Xác định CQGQBT: đơn vị gốc trên hệ thống sẽ nhận hồ sơ giải quyết bồi thường khi Lãnh đạo cấp cuối ký duyệt (đơn vị gốc có luồng Giải quyết YCBT đã cấu hình; admin.org_unit.id) |
| 170 | `case_code` | varchar(50) |  |  | Mã vụ việc toàn trình VVBT-yyyy-nnn, sinh 01 lần ở điểm vào đầu tiên và kế thừa qua mọi hồ sơ của cùng vụ việc |
| 171 | `source` | varchar(30) |  |  | Nguồn hồ sơ: TIEP_NHAN_MOI, DICH_VU_CONG_QUOC_GIA, CHUYEN_CQGQBT, XAC_DINH_CQGQBT |
| 172 | `related_case_code` | varchar(50) |  |  | Vụ việc liên quan (mã vụ việc VVBT của vụ việc trước đó), không bắt buộc |
| 173 | `requester_type` | varchar(20) | x | 'CA_NHAN' | Loại người yêu cầu: CA_NHAN hoặc TO_CHUC |
| 174 | `requester_org_code` | varchar(50) |  |  | Mã số tổ chức của người yêu cầu là tổ chức |
| 175 | `requester_rep_name` | varchar(255) |  |  | Người đại diện theo pháp luật của tổ chức yêu cầu |
| 176 | `requester_rep_position` | varchar(255) |  |  | Chức vụ của người đại diện theo pháp luật của tổ chức yêu cầu |
| 177 | `victim_org_code` | varchar(50) |  |  | Mã số tổ chức của tổ chức bị thiệt hại đã chấm dứt tồn tại |
| 178 | `accept_doc_no` | varchar(50) |  |  | Số, ký hiệu Mẫu 04/BTNN - Thông báo thụ lý, nhập ở popup Trình duyệt tiếp nhận hồ sơ |
| 179 | `accept_doc_date` | date |  |  | Ngày Mẫu 04/BTNN - Thông báo thụ lý |
| 180 | `draft_doc_no` | varchar(100) |  |  | Số, ký hiệu văn bản đang trình (Mẫu 03/BTNN yêu cầu bổ sung, Mẫu 04/BTNN không thụ lý) nhập ở popup Trình |
| 181 | `draft_doc_date` | date |  |  | Ngày tháng văn bản đang trình (Mẫu 03/BTNN, Mẫu 04/BTNN) |
| 182 | `transfer_option` | varchar(20) |  |  | Không thụ lý KTL_01 - Chuyển cơ quan tiếp nhận mới: MINISTRY (Bộ Tư pháp), PROVINCIAL (Sở Tư pháp), DIRECT (trực tiếp tới cơ quan giải quyết) |
| 183 | `victim_type` | varchar(20) |  |  | Loại người bị thiệt hại: CA_NHAN hoặc TO_CHUC; để trống khi người yêu cầu chính là người bị thiệt hại (hồ sơ cũ coi là cá nhân) |
| 184 | `victim_rep_name` | varchar(255) |  |  | Họ và tên người đại diện theo pháp luật của tổ chức bị thiệt hại (hồ sơ Dịch vụ công) |
| 185 | `victim_rep_position` | varchar(255) |  |  | Chức vụ người đại diện theo pháp luật của tổ chức bị thiệt hại (hồ sơ Dịch vụ công) |
| 186 | `not_competent_transfer_no` | integer |  |  | Lần chuyển do không thuộc thẩm quyền (Không thụ lý KTL_01): lần thứ n của chuỗi hồ sơ cùng mã vụ việc, ghi trên hồ sơ chuyển đi lúc trình; trống khi không áp dụng quy tắc đếm lần |
| 187 | `transfer_auto_created` | boolean | x | false | Hồ sơ chuyển đi do KTL_01 bắt buộc chuyển Bộ Tư pháp / Sở Tư pháp (từ đơn vị thứ 2) nên hồ sơ Xác định CQGQBT ở cơ quan nhận do hệ thống tự tạo |
| 188 | `transfer_to_own_unit` | boolean | x | false | Hồ sơ chuyển đi do KTL_01 cho CHÍNH đơn vị đang xử lý (Bộ Tư pháp / Sở Tư pháp): nhãn nối thêm (bộ phận Xác định CQGQBT) |
| 189 | `verification_extension_from` | date |  |  | Thỏa thuận việc kéo dài thời gian xác minh: Từ ngày (có giá trị là đã tích); dữ liệu cũ chỉ có nội dung chữ thì lấy ngày đầu tiên trong nội dung |
| 190 | `verification_extension_to` | date |  |  | Thỏa thuận việc kéo dài thời gian xác minh: Đến ngày (không bắt buộc, nếu có phải lớn hơn hoặc bằng Từ ngày) |
| 191 | `negotiation_agency_members` | jsonb |  |  | Khối 1 Cơ quan, tổ chức tham gia thương lượng: mảng JSON {group REQUIRED\|OTHER, roles, unit, fullName, position, absent, absentReason}; trống với kết quả cũ chỉ có negotiation_participants |
| 192 | `negotiation_party_members` | jsonb |  |  | Khối 2 Người yêu cầu bồi thường / người đại diện / người bảo vệ quyền lợi ích hợp pháp tham gia thương lượng: mảng JSON {fullName, idDocNo, address} |
| 193 | `negotiation_extension_from` | date |  |  | Thỏa thuận kéo dài thương lượng: Từ ngày (có giá trị là đã tích) |
| 194 | `negotiation_extension_to` | date |  |  | Thỏa thuận kéo dài thương lượng: Đến ngày (không bắt buộc, nếu có phải lớn hơn hoặc bằng Từ ngày) |
| 195 | `negotiation_early_effect` | text |  |  | Nội dung thỏa thuận hiệu lực sớm hơn của Quyết định giải quyết bồi thường (có giá trị là đã tích); là Thời điểm có hiệu lực mặc định khi lập Quyết định |
| 196 | `honour_proactive` | boolean | x | false | Hồ sơ cán bộ chủ động phục hồi danh dự (Hình thức tạo hồ sơ = Cán bộ chủ động phục hồi danh dự); Hình thức tiếp nhận DM_25 = CAN_BO_PHUC_HOI_DANH_DU |
| 197 | `honour_supplemented` | boolean | x | false | Yêu cầu phục hồi danh dự được cán bộ bổ sung tại bước Xác minh thiệt hại / Thương lượng (hồ sơ không có yêu cầu này từ đầu) |
| 198 | `honour_supplement_step` | varchar(30) |  |  | Bước bổ sung yêu cầu phục hồi danh dự: XAC_MINH (Xác minh thiệt hại) hoặc THUONG_LUONG (Thương lượng); rỗng khi không bổ sung |
| 199 | `honour_status` | varchar(50) |  |  | Trạng thái nhánh Phục hồi danh dự của vụ việc 2 nhánh: DANG_PHUC_HOI, HOAN_PHUC_HOI, HOAN_THANH (ý kiến Từ chối cũng về HOAN_THANH; giá trị TU_CHOI_PHUC_HOI cũ đã đổi sang HOAN_THANH); rỗng khi vụ việc chưa có nhánh này hoặc nhánh chưa bắt đầu. Các bước Thông báo / Ý kiến phản hồi / Tổ chức thực hiện là bước của tiến trình (btnn.claim_honour), không phải trạng thái |
| 200 | `honour_started_at` | timestamptz |  |  | Thời điểm nhánh Phục hồi danh dự bắt đầu: Quyết định cử người giải quyết được duyệt hoặc ban hành; hồ sơ cán bộ chủ động thì lúc duyệt Thông báo |
| 201 | `case_status` | varchar(50) |  |  | Trạng thái vụ việc tổng hợp từ status và honour_status theo SRS GQ YCBT dòng 128 (giai đoạn chung / chỉ một nhánh / cả hai: nhánh tiền chưa Hoàn thành thì theo nhánh tiền, đã Hoàn thành thì theo nhánh Phục hồi danh dự); chỉ ứng dụng ghi (CaseStatusRollup), mã cùng bộ với cột status |
| 202 | `merged_phdd_code` | varchar(50) |  |  | Mã PHDD-yyyy-xxx cũ đã gộp vào hồ sơ này; tra ngược từ mã cũ ở btnn.claim_code_alias |
| 203 | `court_linked_claim_id` | uuid |  |  | Vụ việc Tòa án: hồ sơ Giải quyết YCBT được chọn làm vụ việc liên kết (btnn.claim.id); trống khi không có vụ việc liên kết |
| 204 | `court_linked_claim_code` | varchar(50) |  |  | Vụ việc Tòa án: Mã hồ sơ GQBT của vụ việc liên kết tại thời điểm chọn |
| 205 | `court_linked_agency_name` | varchar(255) |  |  | Vụ việc Tòa án: Cơ quan giải quyết của vụ việc liên kết tại thời điểm chọn |
| 206 | `court_linked_status` | varchar(50) |  |  | Vụ việc Tòa án: trạng thái vụ việc liên kết tại thời điểm chọn (mã DM_24) |
| 207 | `negotiation_payment` | jsonb |  |  | Phương thức chi trả tiền bồi thường theo kết quả thương lượng: {method, recipientName, recipientIdDocNo, recipientAddress, bankAccountName, bankAccountNo, bankName, bankBranch}; không ghi đè người nhận tiền của hồ sơ |
| 208 | `negotiation_other_rights` | varchar(2000) |  |  | Khôi phục quyền, lợi ích hợp pháp khác (nếu có) theo kết quả thương lượng; chỉ khi hồ sơ tích Yêu cầu khôi phục quyền và lợi ích hợp pháp khác |
| 209 | `negotiation_required_heading` | varchar(500) |  |  | Phần ghi kèm tiêu đề nhóm Thành phần bắt buộc lúc lưu kết quả thương lượng: (Cấp đơn vị: ...; Lĩnh vực ...) |
| 210 | `decision_prev_status` | varchar(30) |  |  | Trạng thái vụ việc ngay trước khi trình Hủy QĐ / Sửa chữa, bổ sung QĐ; cấp cuối duyệt hoặc rút yêu cầu thì vụ việc quay về trạng thái này |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `claim_claim_code_key`: `(claim_code)`
- Khóa ngoại `claim_court_linked_claim_id_fkey`: `(court_linked_claim_id)` → [`btnn.claim`](#btnn-claim) `(id)`
- Khóa ngoại `claim_related_claim_id_fkey`: `(related_claim_id)` → [`btnn.claim`](#btnn-claim) `(id)`
- Ràng buộc `ck_claim_honour_status_values`: `(((honour_status IS NULL) OR ((honour_status) = ANY ((ARRAY['DANG_PHUC_HOI', 'HOAN_PHUC_HOI', 'TU_CHOI_PHUC_HOI', 'HOAN_THANH'])))))`
- Ràng buộc `ck_claim_honour_supplement_consistent`: `(((honour_supplemented AND (honour_supplement_step IS NOT NULL)) OR ((NOT honour_supplemented) AND (honour_supplement_step IS NULL))))`
- Ràng buộc `ck_claim_honour_supplement_step`: `(((honour_supplement_step IS NULL) OR ((honour_supplement_step) = ANY ((ARRAY['XAC_MINH', 'THUONG_LUONG'])))))`
- Ràng buộc `ck_claim_negotiation`: `(((negotiation_result IS NULL) OR ((negotiation_result) = ANY (ARRAY['THANH_CONG', 'KHONG_THANH_CONG']))))`
- Ràng buộc `ck_claim_negotiation_extension_range`: `(((negotiation_extension_to IS NULL) OR (negotiation_extension_from IS NULL) OR (negotiation_extension_to >= negotiation_extension_from)))`
- Ràng buộc `ck_claim_not_competent_no`: `(((not_competent_transfer_no IS NULL) OR (not_competent_transfer_no >= 1)))`
- Ràng buộc `ck_claim_payment`: `(((payment_method IS NULL) OR ((payment_method) = ANY (ARRAY['TIEN_MAT', 'CHUYEN_KHOAN']))))`
- Ràng buộc `ck_claim_requester_type`: `(((requester_type) = ANY ((ARRAY['CA_NHAN', 'TO_CHUC']))))`
- Ràng buộc `ck_claim_source`: `(((source) = ANY ((ARRAY['TIEP_NHAN_MOI', 'DICH_VU_CONG_QUOC_GIA', 'CHUYEN_CQGQBT', 'XAC_DINH_CQGQBT']))))`
- Ràng buộc `ck_claim_transfer_option`: `(((transfer_option) = ANY ((ARRAY['MINISTRY', 'PROVINCIAL', 'DIRECT']))))`
- Ràng buộc `ck_claim_verification_extension_range`: `(((verification_extension_to IS NULL) OR (verification_extension_from IS NULL) OR (verification_extension_to >= verification_extension_from)))`
- Ràng buộc `ck_claim_victim_type`: `(((victim_type) = ANY ((ARRAY['CA_NHAN', 'TO_CHUC']))))`
- Chỉ mục `ix_claim_case_code`: `(case_code)`
- Chỉ mục `ix_claim_case_status`: `(case_status)`
- Chỉ mục `ix_claim_court_linked_claim`: `(court_linked_claim_id)` `WHERE (court_linked_claim_id IS NOT NULL)`
- Chỉ mục `ix_claim_court_respondent`: `(respondent_unit_id)`
- Chỉ mục `ix_claim_received`: `(received_at)`
- Chỉ mục `ix_claim_received_unit`: `(received_unit_code, received_at DESC)`
- Chỉ mục `ix_claim_related`: `(related_claim_id)`
- Chỉ mục `ix_claim_request_type`: `(request_type, received_at DESC)`
- Chỉ mục `ix_claim_resolution_queue`: `(request_type, status, received_at DESC)`
- Chỉ mục `ix_claim_status`: `(status)`
- Chỉ mục `ix_claim_unit`: `(handling_unit_id)`

<a id="btnn-claim-attachment"></a>

##### `btnn.claim_attachment`

Thành phần hồ sơ của vụ việc YCBT

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  |  |
| 2 | `claim_id` | uuid | x |  |  |
| 3 | `doc_name` | varchar(255) |  |  |  |
| 4 | `file_id` | uuid |  |  |  |
| 5 | `is_required` | boolean | x | false |  |
| 6 | `sort_order` | integer |  |  |  |
| 7 | `doc_group` | varchar(30) | x | 'HO_SO' | Nhóm tài liệu: HO_SO (bảng tài liệu đính kèm của hồ sơ), BO_SUNG (kèm Phiếu hướng dẫn bổ sung), CAN_CU (văn bản làm căn cứ yêu cầu bồi thường), CHUYEN_XU_LY (tệp đính kèm khi Chuyển CQGQBT), PHOI_HOP (tài liệu cán bộ phối hợp bổ sung) |
| 8 | `added_by_id` | uuid |  |  | Cán bộ phối hợp bổ sung tài liệu (nhóm PHOI_HOP) - admin.account.id |
| 9 | `component_code` | varchar(30) |  |  | Thành phần hồ sơ E-Form Dịch vụ công: VB_YEU_CAU_BT, VB_CAN_CU_YCBT, VB_UY_QUYEN_YCBT, TAI_LIEU_KHAC; để trống với tệp nhập tay |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Khóa ngoại `claim_attachment_claim_id_fkey`: `(claim_id)` → [`btnn.claim`](#btnn-claim) `(id)`
- Chỉ mục `ix_claim_attachment_claim`: `(claim_id)`

<a id="btnn-claim-damage"></a>

##### `btnn.claim_damage`

Khoản thiệt hại của vụ việc, một dòng cho mỗi loại thiệt hại DM_27

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  |  |
| 2 | `claim_id` | uuid | x |  |  |
| 3 | `damage_type_code` | varchar(50) | x |  |  |
| 4 | `requested_amount` | numeric(18,0) |  |  |  |
| 5 | `verified_amount` | numeric(18,0) |  |  | Mức xác minh được, điền ở bước Đang xác minh thiệt hại |
| 6 | `agreed_amount` | numeric(18,0) |  |  | Mức thống nhất sau thương lượng, là căn cứ lập Quyết định |
| 7 | `note` | varchar(1000) |  |  |  |
| 8 | `sort_order` | integer |  |  |  |
| 9 | `requested_calculation` | text |  |  | Cách tính / diễn giải công thức do NGƯỜI YÊU CẦU đưa ra, nhập ở MH02 |
| 10 | `verify_note` | varchar(500) |  |  |  |
| 11 | `verify_date` | date |  |  |  |
| 12 | `verify_place` | varchar(255) |  |  |  |
| 13 | `verify_participants` | varchar(500) |  |  |  |
| 14 | `verify_method` | text |  |  |  |
| 15 | `verify_calculation` | text |  |  | Cách tính của CÁN BỘ sau khi xác minh thực tế - khối 3 MH03, khác requested_calculation |
| 16 | `agreed_note` | varchar(500) |  |  |  |
| 17 | `negotiated_amount` | numeric(18,0) |  |  | Mức tiền bồi thường do cán bộ nhập ở bước Thương lượng (Đồng ý thương lượng); agreed_amount là mức ÁP DỤNG cho Quyết định: Thành công lấy cột này, Không thành công lấy mức xác minh |
| 18 | `negotiation_status` | varchar(20) |  |  | Trạng thái thương lượng của từng thiệt hại: THANH_CONG (Mức tiền bồi thường theo thương lượng), KHONG_THANH_CONG (Quyết định lấy Mức xác minh), KHONG_TIEP_TUC (Không tiếp tục thương lượng - không chuyển sang Quyết định) |
| 19 | `is_supplement` | boolean | x | false | Cờ mục bổ sung: true là mục do cán bộ thêm tại bước Xác minh thiệt hại / Thương lượng, không thuộc yêu cầu của hồ sơ (số tiền yêu cầu lưu 0); false là mục theo yêu cầu của hồ sơ |
| 20 | `supplement_step` | varchar(20) |  |  | Bước thêm mục bổ sung: XAC_MINH hoặc THUONG_LUONG; để trống với mục theo yêu cầu của hồ sơ |
| 21 | `damage_name` | varchar(500) |  |  | Tên / nội dung thiệt hại do người dùng nhập, chỉ dòng nhóm VII Các thiệt hại khác (mã TH_KHAC_<hậu tố>); mục của danh mục loại thiệt hại để trống |

- Cột kỹ thuật: `created_at`
- Khóa chính: `(id)`
- Duy nhất `uq_claim_damage`: `(claim_id, damage_type_code)`
- Khóa ngoại `claim_damage_claim_id_fkey`: `(claim_id)` → [`btnn.claim`](#btnn-claim) `(id)`
- Ràng buộc `ck_claim_damage_negotiation_status`: `(((negotiation_status IS NULL) OR ((negotiation_status) = ANY ((ARRAY['THANH_CONG', 'KHONG_THANH_CONG', 'KHONG_TIEP_TUC'])))))`
- Ràng buộc `ck_claim_damage_supp_step`: `(((supplement_step) = ANY ((ARRAY['XAC_MINH', 'THUONG_LUONG']))))`

<a id="btnn-claim-handler"></a>

##### `btnn.claim_handler`

Cán bộ được Thủ trưởng cử giải quyết hồ sơ khi thụ lý; từ lúc có dòng ở đây, hồ sơ chỉ hiện với các cán bộ này (SRS 4.3.3.1 quy tắc cử người giải quyết)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `claim_id` | uuid | x |  | Vụ việc (btnn.claim.id) |
| 3 | `officer_id` | uuid |  |  | Tài khoản cán bộ được cử - admin.account.id; trống = dòng nhập tự do (Chưa có tài khoản), hồ sơ khi đó hiện với mọi cán bộ của cơ quan giải quyết |
| 4 | `officer_name` | varchar(255) | x |  | Họ và tên lúc cử (lấy theo tài khoản) |
| 5 | `position_name` | varchar(255) |  |  | Chức vụ lúc cử (lấy theo tài khoản) |
| 6 | `email` | varchar(255) |  |  | Thư điện tử lúc cử (lấy theo tài khoản) |
| 7 | `unit_id` | uuid |  |  | Đơn vị của cán bộ lúc cử - admin.org_unit.id |
| 8 | `unit_name` | varchar(255) |  |  | Tên đơn vị lúc cử |
| 9 | `sort_order` | integer | x | 1 | Thứ tự cử; cán bộ đầu tiên là Cán bộ xử lý đại diện khi liên kết sang module khác |
| 10 | `assigned_at` | timestamptz | x | now() | Thời điểm Lãnh đạo xác nhận thụ lý và cử người giải quyết |
| 11 | `assigned_by` | uuid |  |  | Người cử - admin.account.id |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_claim_handler`: `(claim_id, officer_id)`
- Khóa ngoại `claim_handler_claim_id_fkey`: `(claim_id)` → [`btnn.claim`](#btnn-claim) `(id)`
- Chỉ mục `ix_claim_handler_officer`: `(officer_id, claim_id)`

<a id="btnn-claim-collaborator"></a>

##### `btnn.claim_collaborator`

Cán bộ phối hợp của hồ sơ do Lãnh đạo chỉ định khi Phân công cán bộ; thu hồi phân công thì xóa

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `claim_id` | uuid | x |  | Hồ sơ (btnn.claim.id) |
| 3 | `officer_id` | uuid | x |  | Cán bộ phối hợp - admin.account.id, khác cán bộ chủ trì của hồ sơ |
| 4 | `sort_order` | integer | x | 1 | Thứ tự chọn lúc phân công, từ 1 |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_claim_collaborator`: `(claim_id, officer_id)`
- Khóa ngoại `claim_collaborator_claim_id_fkey`: `(claim_id)` → [`btnn.claim`](#btnn-claim) `(id)`
- Chỉ mục `ix_claim_collaborator_officer`: `(officer_id, claim_id)`

<a id="btnn-claim-supplement-request"></a>

##### `btnn.claim_supplement_request`

Lịch sử yêu cầu bổ sung hồ sơ bồi thường - mỗi lần gửi hoặc in Phiếu là một dòng, không ghi đè

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `claim_id` | uuid | x |  | Vụ việc yêu cầu bồi thường phát sinh yêu cầu bổ sung |
| 3 | `requested_at` | timestamptz | x | now() | Thời điểm gửi yêu cầu bổ sung |
| 4 | `requested_by` | uuid |  |  | admin.account.id của cán bộ gửi yêu cầu |
| 5 | `officer_name` | varchar(255) |  |  | Họ tên cán bộ, chụp lại lúc gửi để vết không đổi khi tài khoản đổi tên |
| 6 | `content` | text | x |  | Nội dung yêu cầu bổ sung |
| 7 | `due_date` | date |  |  | Hạn bổ sung in trên Phiếu |
| 8 | `printed` | boolean | x | false | Dòng sinh ra do IN Phiếu hướng dẫn; FALSE là dòng sinh ra do gửi yêu cầu bổ sung |
| 9 | `submitted_at` | timestamptz |  |  | Thời điểm người yêu cầu nộp lại hồ sơ bổ sung; NULL là chưa nộp |
| 10 | `response_content` | text |  |  | Nội dung cán bộ ghi nhận đã bổ sung, nhập ở khối 2 của MH03 khi bấm Hoàn thành bổ sung |
| 11 | `baseline_snapshot` | jsonb |  |  | Giá trị hồ sơ trước bổ sung của lần yêu cầu này (MH02 Tiếp nhận hồ sơ bổ sung): {values, damages, basisDocs, attachments}; chỉ trên dòng gửi yêu cầu (printed = false), chụp khi hồ sơ chuyển sang Yêu cầu bổ sung |

- Cột kỹ thuật: `created_at`
- Khóa chính: `(id)`
- Khóa ngoại `claim_supplement_request_claim_id_fkey`: `(claim_id)` → [`btnn.claim`](#btnn-claim) `(id)`
- Chỉ mục `ix_claim_supplement_claim`: `(claim_id, requested_at DESC)`

<a id="btnn-claim-verification-round"></a>

##### `btnn.claim_verification_round`

Mỗi lần Lưu kết quả xác minh / Hoàn thành xác minh ghi thêm một dòng, không ghi đè (SRS 4.3.3.1 xác minh thiệt hại nhiều lần)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `claim_id` | uuid | x |  | Vụ việc (btnn.claim.id) |
| 3 | `round_no` | integer | x |  | Lần lưu thứ mấy của hồ sơ, từ 1 |
| 4 | `saved_at` | timestamptz | x | now() | Thời điểm lưu |
| 5 | `saved_by` | uuid |  |  | Người lưu - admin.account.id |
| 6 | `saved_by_name` | varchar(255) |  |  | Họ và tên người lưu lúc lưu |
| 7 | `completed` | boolean | x | false | TRUE là lần Hoàn thành xác minh |
| 8 | `total_verified` | numeric(18,0) | x | 0 | Tổng Mức xác minh của lần lưu |
| 9 | `participants` | jsonb | x | '[]' | Thành phần tham gia xác minh - mảng JSON {fullName, position, unit} |
| 10 | `details` | jsonb | x | '[]' | Từng hạng mục thiệt hại tại lần lưu - mảng JSON {damageTypeCode, requestedAmount, verifiedAmount, note, date, place, method, calculation} |
| 11 | `extension_note` | text |  |  | Thỏa thuận việc kéo dài thời gian xác minh |
| 12 | `other_note` | text |  |  | Các nội dung khác liên quan đến quá trình xác minh |
| 13 | `extension_from` | date |  |  | Thỏa thuận kéo dài xác minh của lần lưu: Từ ngày (có giá trị là đã tích) |
| 14 | `extension_to` | date |  |  | Thỏa thuận kéo dài xác minh của lần lưu: Đến ngày (không bắt buộc) |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Duy nhất `uq_claim_verification_round`: `(claim_id, round_no)`
- Khóa ngoại `claim_verification_round_claim_id_fkey`: `(claim_id)` → [`btnn.claim`](#btnn-claim) `(id)`
- Ràng buộc `ck_claim_verification_round_extension_range`: `(((extension_to IS NULL) OR (extension_from IS NULL) OR (extension_to >= extension_from)))`

<a id="btnn-claim-redo"></a>

##### `btnn.claim_redo`

Mỗi lần Giải quyết lại vụ việc có Quyết định giải quyết bồi thường bị hủy (SRS GQ YCBT 4.3.3.1.23): bước được đưa về, lý do, căn cứ là Quyết định hủy và bản chụp dữ liệu bước làm lại (kết quả thương lượng, cán bộ được cử) chuyển sang chỉ đọc

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `claim_id` | uuid | x |  | Vụ việc (btnn.claim.id) |
| 3 | `seq` | integer | x |  | Lần Giải quyết lại của vụ việc, từ 1 |
| 4 | `step` | varchar(30) | x |  | Bước giải quyết lại = trạng thái vụ việc sau khi lưu: CHO_THU_LY (Cử người giải quyết bồi thường), DANG_XAC_MINH, DANG_THUONG_LUONG, CHO_BAN_HANH_QD |
| 5 | `reason` | varchar(2000) | x |  | Lý do giải quyết lại |
| 6 | `status_before` | varchar(30) | x |  | Trạng thái vụ việc ngay trước khi giải quyết lại (CHO_THUC_THI hoặc HOAN_THANH) |
| 7 | `cancelled_decision_id` | uuid |  |  | Quyết định giải quyết bồi thường bị hủy làm căn cứ (btnn.claim_decision.id) |
| 8 | `cancelled_decision_no` | varchar(100) |  |  | Số Quyết định giải quyết bồi thường bị hủy tại thời điểm giải quyết lại |
| 9 | `cancelled_decision_date` | date |  |  | Ngày Quyết định giải quyết bồi thường bị hủy |
| 10 | `cancelled_signer_name` | varchar(255) |  |  | Người ký Quyết định giải quyết bồi thường bị hủy |
| 11 | `cancel_decision_no` | varchar(100) |  |  | Số Quyết định hủy (Ký số: Số, ký hiệu văn bản khi ban hành; Ký ngoài: Số quyết định hủy nhập tại popup Hủy QĐ) |
| 12 | `cancel_decision_date` | date |  |  | Ngày Quyết định hủy |
| 13 | `cancel_reason` | varchar(4000) |  |  | Lý do hủy Quyết định |
| 14 | `negotiation_snapshot` | jsonb |  |  | Kết quả thương lượng hiện hành chuyển thành một lần trong Lịch sử các lần thương lượng (chỉ khi bước làm lại là Cử người, Xác minh hoặc Thương lượng và vụ việc đã có kết quả thương lượng) |
| 15 | `appointment_snapshot` | jsonb |  |  | Quyết định cử người giải quyết bồi thường và danh sách cán bộ được cử hiện hành trước khi cử lại: {handlers, documents}; chỉ khi bước làm lại là Cử người giải quyết bồi thường |
| 16 | `redo_at` | timestamptz | x | now() | Thời điểm giải quyết lại |
| 17 | `redo_by` | uuid |  |  | Người thực hiện - admin.account.id |
| 18 | `redo_by_name` | varchar(255) |  |  | Họ và tên người thực hiện lúc giải quyết lại |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Duy nhất `uq_claim_redo`: `(claim_id, seq)`
- Khóa ngoại `claim_redo_cancelled_decision_id_fkey`: `(cancelled_decision_id)` → [`btnn.claim_decision`](#btnn-claim-decision) `(id)`
- Khóa ngoại `claim_redo_claim_id_fkey`: `(claim_id)` → [`btnn.claim`](#btnn-claim) `(id)`
- Ràng buộc `ck_claim_redo_step`: `(((step) = ANY ((ARRAY['CHO_THU_LY', 'DANG_XAC_MINH', 'DANG_THUONG_LUONG', 'CHO_BAN_HANH_QD']))))`
- Chỉ mục `ix_claim_redo_decision`: `(cancelled_decision_id)` `WHERE (cancelled_decision_id IS NOT NULL)`

#### 3.3.2. Phê duyệt luồng ký BTNN - `BTNN_PHE_DUYET`

Dùng chung cho hồ sơ YCBT, quyết định, đề nghị kinh phí, hồ sơ hoàn trả và hồ sơ quản lý nhà nước; đối tượng xác định bằng (owner_type, owner_id). Ô ký từng cấp (workflow_sign_box) và các phiên bản PDF đã đóng dấu ký (workflow_file_version) gắn với văn bản trình đi của phiếu trình (workflow_approval_document: văn bản chính kèm số, ngày, nơi nhận, biến điền mẫu và tài liệu kèm theo; tệp lưu ngay lúc trình).

| Bảng | Mô tả |
|---|---|
| [`btnn.workflow_route`](#btnn-workflow-route) | Định tuyến theo luồng Phân công của một đối tượng nghiệp vụ BTNN (hiện là hồ sơ YCBT, owner_type = claim): đơn vị gốc, đơn vị đang phân công, bước hiện tại, cán bộ chủ trì (1 dòng/đối tượng) |
| [`btnn.workflow_assignment`](#btnn-workflow-assignment) | Lượt phân công của một đối tượng nghiệp vụ BTNN: chuyển đơn vị cấp dưới hoặc giao cán bộ chủ trì; thu hồi thì xóa lượt gần nhất |
| [`btnn.workflow_approval`](#btnn-workflow-approval) | Một lần trình ký duyệt của một đối tượng nghiệp vụ BTNN (hồ sơ YCBT, đề nghị kinh phí, hồ sơ hoàn trả); luồng Ký duyệt chốt lúc trình, trình lại thì bắt đầu lại từ cấp đầu |
| [`btnn.workflow_approval_level`](#btnn-workflow-approval-level) | Cấp ký duyệt của một lần trình: mỗi cấp là một đơn vị của luồng Ký duyệt, cấp 1 là đơn vị sát cán bộ chủ trì |
| [`btnn.workflow_approval_document`](#btnn-workflow-approval-document) | Văn bản trình đi của phiếu trình (btnn.workflow_approval): văn bản chính (doc_type khác NULL, kèm số/ngày/nơi nhận/biến điền mẫu) và tài liệu kèm theo; tệp lưu ngay lúc trình |
| [`btnn.workflow_approval_signature`](#btnn-workflow-approval-signature) | Vết ký số của lãnh đạo ở một cấp ký duyệt lên từng văn bản đính kèm phiếu trình. is_simulated = true là ký giả lập, chưa có giá trị pháp lý. |
| [`btnn.workflow_sign_box`](#btnn-workflow-sign-box) | Ô ký của một cấp phê duyệt trên một văn bản đính kèm phiếu trình: trang và vị trí theo tỷ lệ so với trang PDF (gốc ở góc trên trái); cấp không ký số có thể không có ô (ký nháy là tùy chọn) |
| [`btnn.workflow_file_version`](#btnn-workflow-file-version) | Các phiên bản PDF của một văn bản đính kèm phiếu trình: BASE là bản PDF gốc (version 0), mỗi lần cấp phê duyệt đóng dấu ký sinh một phiên bản mới; bản gốc và bản trung gian đều được giữ, bản ACTIVE cuối là văn bản hiện hành |
| [`btnn.workflow_history`](#btnn-workflow-history) | Lịch sử xử lý DUY NHẤT của BTNN: thao tác phân công, trình / phê duyệt / từ chối / thu hồi, ký số, đổi trạng thái của hồ sơ YCBT, quyết định, đề nghị kinh phí, hồ sơ hoàn trả và hồ sơ quản lý nhà nước; đối tượng xác định bằng (owner_type, owner_id) |

<a id="btnn-workflow-route"></a>

##### `btnn.workflow_route`

Định tuyến theo luồng Phân công của một đối tượng nghiệp vụ BTNN (hiện là hồ sơ YCBT, owner_type = claim): đơn vị gốc, đơn vị đang phân công, bước hiện tại, cán bộ chủ trì (1 dòng/đối tượng)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `flow_id` | uuid | x |  | Luồng Phân công đã khớp lúc tiếp nhận (btnn.intake_flow.id) |
| 3 | `root_unit_id` | uuid | x |  | Đơn vị gốc: đơn vị khớp bước 1 của luồng, nơi hồ sơ chờ phân công đầu tiên - admin.org_unit.id, không khóa ngoại xuyên schema |
| 4 | `current_unit_id` | uuid | x |  | Đơn vị đang phân công (hoặc đơn vị đã giao cán bộ) - admin.org_unit.id |
| 5 | `current_step` | integer | x |  | Thứ tự bước của luồng ứng với đơn vị đang phân công, từ 1 |
| 6 | `lead_officer_id` | uuid |  |  | Cán bộ chủ trì được giao ở bước cuối - admin.account.id; trống khi chưa giao hoặc đã thu hồi |
| 7 | `origin_center_code` | varchar(50) |  |  | Mã Trung tâm [DM_08] của hồ sơ trước khi giao cán bộ, để trả lại khi thu hồi phân công |
| 8 | `flow_version_no` | integer |  | 1 | Phiên bản của luồng Phân công đang hiệu lực lúc hồ sơ vào luồng; hồ sơ xử lý theo bước của phiên bản này suốt vòng đời. Trống: tra phiên bản đang hiệu lực |
| 9 | `owner_type` | varchar(40) | x |  | Bảng của đối tượng được định tuyến (btnn.<owner_type>), ví dụ claim; cùng owner_id xác định đối tượng, không khóa ngoại vì đa hình |
| 10 | `owner_id` | uuid | x |  | Id đối tượng được định tuyến (btnn.<owner_type>.id) |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_workflow_route_owner`: `(owner_type, owner_id)`
- Khóa ngoại `workflow_route_flow_id_fkey`: `(flow_id)` → [`btnn.intake_flow`](#btnn-intake-flow) `(id)`
- Ràng buộc `ck_workflow_route_step`: `((current_step >= 1))`
- Chỉ mục `ix_workflow_route_current_unit`: `(current_unit_id)`
- Chỉ mục `ix_workflow_route_lead_officer`: `(lead_officer_id)`
- Chỉ mục `ixf_workflow_route_flow_id`: `(flow_id)`

<a id="btnn-workflow-assignment"></a>

##### `btnn.workflow_assignment`

Lượt phân công của một đối tượng nghiệp vụ BTNN: chuyển đơn vị cấp dưới hoặc giao cán bộ chủ trì; thu hồi thì xóa lượt gần nhất

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `seq` | integer | x |  | Số thứ tự lượt chuyển trong đối tượng, từ 1 |
| 3 | `kind` | varchar(10) | x |  | UNIT chuyển đơn vị, OFFICER giao cán bộ chủ trì |
| 4 | `from_unit_id` | uuid | x |  | Đơn vị chuyển - admin.org_unit.id |
| 5 | `from_step` | integer | x |  | Bước của luồng ứng với đơn vị chuyển |
| 6 | `to_unit_id` | uuid |  |  | Đơn vị nhận khi kind = UNIT - admin.org_unit.id |
| 7 | `to_step` | integer |  |  | Bước của luồng ứng với đơn vị nhận |
| 8 | `to_officer_id` | uuid |  |  | Cán bộ chủ trì khi kind = OFFICER - admin.account.id |
| 9 | `actor_id` | uuid | x |  | Lãnh đạo thực hiện lượt chuyển - admin.account.id |
| 10 | `opinion` | text |  |  | Ý kiến chỉ đạo |
| 11 | `status` | varchar(10) | x | 'PENDING' | Tình trạng: PENDING chưa xử lý, PROCESSED đã xử lý |
| 12 | `viewed_at` | timestamptz |  |  | Lần đầu bên nhận mở xem hồ sơ; xem không tính là đã xử lý |
| 13 | `viewed_by` | uuid |  |  | Người bên nhận xem lần đầu - admin.account.id |
| 14 | `processed_at` | timestamptz |  |  | Thời điểm bên nhận chuyển tiếp/phân công/tiếp nhận (chuyển PROCESSED) |
| 15 | `owner_type` | varchar(40) | x |  | Bảng của đối tượng được phân công (btnn.<owner_type>), ví dụ claim |
| 16 | `owner_id` | uuid | x |  | Id đối tượng được phân công (btnn.<owner_type>.id) |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_workflow_assignment_seq`: `(owner_type, owner_id, seq)`
- Ràng buộc `ck_workflow_assignment_kind`: `(((kind) = ANY (ARRAY['UNIT', 'OFFICER'])))`
- Ràng buộc `ck_workflow_assignment_status`: `(((status) = ANY (ARRAY['PENDING', 'PROCESSED'])))`
- Ràng buộc `ck_workflow_assignment_target`: `(((((kind) = 'UNIT') AND (to_unit_id IS NOT NULL) AND (to_officer_id IS NULL)) OR (((kind) = 'OFFICER') AND (to_officer_id IS NOT NULL))))`
- Chỉ mục `ix_workflow_assignment_actor`: `(actor_id)`

<a id="btnn-workflow-approval"></a>

##### `btnn.workflow_approval`

Một lần trình ký duyệt của một đối tượng nghiệp vụ BTNN (hồ sơ YCBT, đề nghị kinh phí, hồ sơ hoàn trả); luồng Ký duyệt chốt lúc trình, trình lại thì bắt đầu lại từ cấp đầu

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `cycle` | integer | x |  | Lần trình thứ mấy của đối tượng, từ 1 |
| 3 | `content_code` | varchar(30) | x |  | Nội dung trình: hồ sơ YCBT - HOAN_THANH_XAC_DINH Kết quả xác định CQGQBT, YEU_CAU_BO_SUNG Yêu cầu bổ sung, TU_CHOI Từ chối, TIEP_NHAN_YEU_CAU Tiếp nhận yêu cầu, TIEP_NHAN_HO_SO Tiếp nhận hồ sơ, KHONG_THU_LY Không thụ lý, CHUYEN_CQGQBT Chuyển CQGQBT, QUYET_DINH_GQBT Quyết định GQBT, HUY_QD Hủy QĐ, SUA_CHUA_QD Sửa chữa, bổ sung QĐ; kinh phí - DN_TAM_UNG, DN_CAP_KINH_PHI; hoàn trả - QD_THANH_LAP_HD, DT_QD_HOAN_TRA |
| 4 | `opinion` | text |  |  | Ý kiến trình của cán bộ chủ trì |
| 5 | `submitted_by` | uuid | x |  | Cán bộ chủ trì trình - admin.account.id |
| 6 | `submitted_at` | timestamptz | x | now() | Thời điểm trình |
| 7 | `status` | varchar(10) | x | 'PENDING' | PENDING đang chờ các cấp, APPROVED cấp cuối đã phê duyệt, RETURNED bị trả lại |
| 8 | `current_level` | integer | x | 1 | Cấp phê duyệt đang đến lượt, từ 1 |
| 9 | `total_levels` | integer | x |  | Tổng số cấp phê duyệt của lần trình |
| 10 | `returned_by` | uuid |  |  | Lãnh đạo từ chối phê duyệt - admin.account.id |
| 11 | `returned_unit_id` | uuid |  |  | Đơn vị của cấp từ chối phê duyệt - admin.org_unit.id |
| 12 | `returned_at` | timestamptz |  |  | Thời điểm trả lại |
| 13 | `returned_reason` | text |  |  | Lý do từ chối phê duyệt |
| 14 | `flow_id` | uuid |  |  | Luồng Ký duyệt (btnn.intake_flow.id) đã dùng lúc trình; trống ở phiếu trình cũ tính động |
| 15 | `flow_version_no` | integer |  |  | Phiên bản của luồng Ký duyệt đang hiệu lực lúc trình |
| 16 | `owner_type` | varchar(40) | x |  | Bảng của đối tượng được trình (btnn.<owner_type>): claim, funding_request, reimbursement |
| 17 | `owner_id` | uuid | x |  | Id đối tượng được trình (btnn.<owner_type>.id) |
| 18 | `business_code` | varchar(50) | x |  | Nghiệp vụ [FLOW_BUSINESS] của luồng Ký duyệt đã dùng lúc trình: XDCQ, GQ_YCBT, TOA_AN, QD_GQBT, KINH_PHI, HOAN_TRA |
| 19 | `sign_mode` | varchar(10) | x | 'SYSTEM' | Hình thức ký ban hành văn bản do cán bộ chọn lúc trình: SYSTEM ký số trên hệ thống theo luồng cấu hình (đóng dấu ký vào PDF), EXTERNAL ký ngoài (duyệt theo luồng, không đóng dấu, không ký số) |
| 20 | `assignees_fixed` | boolean | x | false | true: cán bộ đã chọn Lãnh đạo của MỌI cấp lúc trình, người các cấp cố định (muốn đổi thì từ chối hoặc thu hồi rồi trình lại); false: phiếu cũ, Lãnh đạo cấp sau chọn khi duyệt |
| 21 | `main_content` | varchar(2000) |  |  | Nội dung chính của phiếu trình, riêng với Nội dung trình (opinion) gửi Lãnh đạo: Xác định CQGQBT ghi Nội dung yêu cầu bổ sung hoặc Lý do không thụ lý của lần trình này |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_workflow_approval_cycle`: `(owner_type, owner_id, cycle)`
- Khóa ngoại `workflow_approval_flow_id_fkey`: `(flow_id)` → [`btnn.intake_flow`](#btnn-intake-flow) `(id)`
- Ràng buộc `ck_workflow_approval_levels`: `(((total_levels >= 1) AND (current_level >= 1)))`
- Ràng buộc `ck_workflow_approval_sign_mode`: `(((sign_mode) = ANY ((ARRAY['SYSTEM', 'EXTERNAL']))))`
- Ràng buộc `ck_workflow_approval_status`: `(((status) = ANY (ARRAY['PENDING', 'APPROVED', 'RETURNED'])))`

<a id="btnn-workflow-approval-level"></a>

##### `btnn.workflow_approval_level`

Cấp ký duyệt của một lần trình: mỗi cấp là một đơn vị của luồng Ký duyệt, cấp 1 là đơn vị sát cán bộ chủ trì

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `approval_id` | uuid | x |  | Lần trình (btnn.workflow_approval.id) |
| 3 | `level_no` | integer | x |  | Cấp phê duyệt, từ 1; cấp 1 là đơn vị sát cán bộ chủ trì |
| 4 | `unit_id` | uuid | x |  | Đơn vị phê duyệt - admin.org_unit.id |
| 5 | `step_order` | integer | x |  | Phiếu cũ (approval_step_id trống): thứ tự bước của luồng Phân công ứng với đơn vị để tra Nhóm lãnh đạo; phiếu theo cấu hình: thứ tự cấp của luồng Ký duyệt lúc trình |
| 6 | `result` | varchar(10) | x | 'PENDING' | PENDING chưa phê duyệt, APPROVED phê duyệt, REJECTED từ chối phê duyệt |
| 7 | `actor_id` | uuid |  |  | Lãnh đạo xử lý cấp này - admin.account.id |
| 8 | `acted_at` | timestamptz |  |  | Thời điểm phê duyệt hoặc từ chối |
| 9 | `note` | text |  |  | Ý kiến phê duyệt hoặc lý do từ chối |
| 10 | `viewed_at` | timestamptz |  |  | Lần đầu lãnh đạo của cấp mở xem hồ sơ khi đến lượt |
| 11 | `assignee_id` | uuid |  |  | Lãnh đạo được giao phê duyệt đích danh ở cấp này - admin.account.id; trống = phiếu trình cũ hoặc cấp chưa có nhóm lãnh đạo, coi như giao cả nhóm lãnh đạo của đơn vị |
| 12 | `approval_step_id` | uuid |  |  | Cấp của luồng Ký duyệt (btnn.intake_flow_step, đúng phiên bản lúc trình) dùng tra Nhóm lãnh đạo; trống là phiếu trình cũ tính động theo bước Phân công. Không khóa ngoại để giữ vết nếu luồng bị xóa |
| 13 | `requires_signature` | boolean | x | false | Chụp lúc trình từ bước phê duyệt: lãnh đạo cấp này Phê duyệt và ký số các văn bản đính kèm phiếu trình |
| 14 | `apply_initial` | boolean | x | false | Cán bộ trình chọn áp dụng ký nháy ở cấp này (chỉ cấp không ký số): lúc duyệt hệ thống đóng ảnh chữ ký nháy của Lãnh đạo vào ô đã đặt |
| 15 | `is_custom` | boolean | x | false | true: cấp do người trình tự chọn lúc trình (đơn vị + Lãnh đạo đích danh, không gắn bước cấu hình, approval_step_id trống); false: cấp dựng theo luồng Ký duyệt cấu hình hoặc phiếu cũ |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_workflow_approval_level`: `(approval_id, level_no)`
- Khóa ngoại `workflow_approval_level_approval_id_fkey`: `(approval_id)` → [`btnn.workflow_approval`](#btnn-workflow-approval) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_workflow_approval_level_result`: `(((result) = ANY (ARRAY['PENDING', 'APPROVED', 'REJECTED'])))`
- Chỉ mục `ix_workflow_approval_level_actor`: `(actor_id)`
- Chỉ mục `ix_workflow_approval_level_assignee`: `(assignee_id)`
- Chỉ mục `ix_workflow_approval_level_unit`: `(unit_id, result)`

<a id="btnn-workflow-approval-document"></a>

##### `btnn.workflow_approval_document`

Văn bản trình đi của phiếu trình (btnn.workflow_approval): văn bản chính (doc_type khác NULL, kèm số/ngày/nơi nhận/biến điền mẫu) và tài liệu kèm theo; tệp lưu ngay lúc trình

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `approval_id` | uuid | x |  | Phiếu trình (btnn.workflow_approval.id) |
| 3 | `doc_name` | varchar(255) | x |  | Tên văn bản hiển thị - mặc định là tên tệp |
| 4 | `file_id` | uuid |  |  | Tệp của văn bản trong kho tệp (admin.file_object.id), lưu NGAY lúc trình: tệp tải lên, hoặc tệp Word / PDF hệ thống sinh theo mẫu; bản PDF gốc và các bản đã đóng dấu ký nằm ở workflow_file_version |
| 5 | `source` | varchar(20) | x | 'UPLOADED' | Nguồn: UPLOADED cán bộ tải lên, GENERATED hệ thống sinh theo mẫu (cờ "hệ thống sinh"; vẫn có file_id) |
| 6 | `sort_order` | integer | x | 1 | Thứ tự hiển thị trong phiếu trình, từ 1 |
| 7 | `doc_type` | varchar(30) |  |  | Mã mẫu của văn bản chính của phiếu, ví dụ MAU_02 (Giấy tiếp nhận yêu cầu bồi thường); trống là tài liệu kèm theo |
| 8 | `attachment_group` | varchar(20) |  |  | Chỉ cho tài liệu kèm theo của phiếu trình: ISSUED ban hành kèm theo (mọi đơn vị nhận / xem văn bản thấy), INTERNAL không ban hành kèm theo (nội bộ phục vụ trình duyệt: chỉ đơn vị trình và Lãnh đạo ký duyệt thấy); trống ở văn bản chính |
| 9 | `doc_no` | varchar(100) |  |  | Số, ký hiệu văn bản (văn bản chính) |
| 10 | `doc_date` | date |  |  | Ngày văn bản (văn bản chính) |
| 11 | `issuing_unit_id` | uuid |  |  | Cơ quan ban hành văn bản (admin.org_unit.id) |
| 12 | `issuing_unit_name` | varchar(500) |  |  | Tên cơ quan ban hành tại thời điểm trình |
| 13 | `book_year` | integer |  |  | Năm sổ của văn bản cấp số từ sổ; trống khi số do người dùng nhập |
| 14 | `effective_date` | date |  |  | Ngày hiệu lực của văn bản |
| 15 | `recipients` | text |  |  | Nơi nhận, mỗi dòng một nơi nhận |
| 16 | `template_data` | jsonb |  |  | Các biến điền mẫu khác ngoài số, ngày, nơi nhận: đối tượng JSON {tên biến bỏ dấu ##: giá trị}, thêm signerAccountId / signerName / signerTitle là người ký ban hành |
| 17 | `submit_unit_code` | varchar(50) |  |  | Đơn vị trình của tài liệu kèm theo: đơn vị làm việc của cán bộ trình (mã Trung tâm, không có thì mã Phòng ban, không có thì mã Đơn vị); trống ở văn bản chính và ở dữ liệu cũ không xác định được |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `workflow_approval_document_approval_id_fkey`: `(approval_id)` → [`btnn.workflow_approval`](#btnn-workflow-approval) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_wfd_attachment_group`: `(((attachment_group IS NULL) OR ((attachment_group) = ANY ((ARRAY['ISSUED', 'INTERNAL'])))))`
- Ràng buộc `ck_wfd_attachment_no_type`: `(((attachment_group IS NULL) OR (doc_type IS NULL)))`
- Ràng buộc `ck_workflow_approval_document_source`: `(((source) = ANY (ARRAY['UPLOADED', 'GENERATED'])))`
- Chỉ mục `ix_workflow_approval_document_approval`: `(approval_id, sort_order)`
- Chỉ mục `ix_workflow_approval_document_doc_no`: `(doc_type, doc_no)`

<a id="btnn-workflow-approval-signature"></a>

##### `btnn.workflow_approval_signature`

Vết ký số của lãnh đạo ở một cấp ký duyệt lên từng văn bản đính kèm phiếu trình. is_simulated = true là ký giả lập, chưa có giá trị pháp lý.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `level_id` | uuid | x |  | Cấp ký duyệt đã ký (btnn.workflow_approval_level.id) |
| 3 | `approval_document_id` | uuid | x |  | Văn bản được ký (btnn.workflow_approval_document.id) |
| 4 | `provider` | varchar(50) | x |  | Nhà cung cấp chữ ký số |
| 5 | `serial_number` | varchar(100) | x |  | Số seri chứng thư số |
| 6 | `subject` | varchar(255) |  |  | Chủ thể chứng thư số (tên lãnh đạo ký) |
| 7 | `signer_account_id` | uuid |  |  | Tài khoản lãnh đạo ký (admin.account.id) |
| 8 | `signed_at` | timestamptz | x |  | Thời điểm ký |
| 9 | `is_simulated` | boolean | x |  | true nghĩa là KHÔNG có chữ ký số thật nào được áp lên văn bản |
| 10 | `sign_method` | varchar(10) |  |  | Hình thức ký: USB (USB Token qua phiên ký hai pha) hoặc BYPASS (ký giả lập, is_simulated = true); trống ở vết ký một bước cũ |
| 11 | `sign_item_id` | uuid |  |  | Văn bản trong phiên ký sinh ra vết này (admin.sign_item.id) - ID trần, khác schema; trống ở vết ký một bước cũ |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Duy nhất `uq_workflow_approval_signature`: `(level_id, approval_document_id)`
- Khóa ngoại `workflow_approval_signature_document_id_fkey`: `(approval_document_id)` → [`btnn.workflow_approval_document`](#btnn-workflow-approval-document) `(id)` ON DELETE CASCADE
- Khóa ngoại `workflow_approval_signature_level_id_fkey`: `(level_id)` → [`btnn.workflow_approval_level`](#btnn-workflow-approval-level) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_workflow_approval_signature_method`: `(((sign_method IS NULL) OR ((sign_method) = ANY ((ARRAY['USB', 'BYPASS'])))))`
- Chỉ mục `ix_workflow_approval_signature_document`: `(approval_document_id)`

<a id="btnn-workflow-sign-box"></a>

##### `btnn.workflow_sign_box`

Ô ký của một cấp phê duyệt trên một văn bản đính kèm phiếu trình: trang và vị trí theo tỷ lệ so với trang PDF (gốc ở góc trên trái); cấp không ký số có thể không có ô (ký nháy là tùy chọn)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `approval_document_id` | uuid | x |  | Văn bản của phiếu trình (btnn.workflow_approval_document.id) |
| 3 | `level_no` | integer | x |  | Cấp phê duyệt sở hữu ô (btnn.workflow_approval_level.level_no của cùng phiếu) |
| 4 | `page_no` | integer | x |  | Trang đặt ô, từ 1 |
| 5 | `pos_x` | numeric(9,6) | x |  | Mép trái của ô, tỷ lệ 0-1 so với bề rộng trang |
| 6 | `pos_y` | numeric(9,6) | x |  | Mép trên của ô, tỷ lệ 0-1 so với chiều cao trang |
| 7 | `box_w` | numeric(9,6) | x |  | Bề rộng ô, tỷ lệ 0-1 so với bề rộng trang |
| 8 | `box_h` | numeric(9,6) | x |  | Chiều cao ô, tỷ lệ 0-1 so với chiều cao trang |
| 9 | `status` | varchar(10) | x | 'PLACED' | PLACED đã đặt chưa đóng dấu, STAMPED đã đóng dấu vào PDF |
| 10 | `placed_by` | uuid |  |  | Người đặt hoặc chỉnh ô gần nhất (admin.account.id) |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_workflow_sign_box`: `(approval_document_id, level_no)`
- Khóa ngoại `workflow_sign_box_document_id_fkey`: `(approval_document_id)` → [`btnn.workflow_approval_document`](#btnn-workflow-approval-document) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_workflow_sign_box_geom`: `(((level_no >= 1) AND (page_no >= 1) AND (pos_x >= (0)) AND (pos_y >= (0)) AND (box_w > (0)) AND (box_h > (0)) AND ((pos_x + box_w) <= (1)) AND ((pos_y + box_h) <= (1))))`
- Ràng buộc `ck_workflow_sign_box_status`: `(((status) = ANY ((ARRAY['PLACED', 'STAMPED']))))`

<a id="btnn-workflow-file-version"></a>

##### `btnn.workflow_file_version`

Các phiên bản PDF của một văn bản đính kèm phiếu trình: BASE là bản PDF gốc (version 0), mỗi lần cấp phê duyệt đóng dấu ký sinh một phiên bản mới; bản gốc và bản trung gian đều được giữ, bản ACTIVE cuối là văn bản hiện hành

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `approval_document_id` | uuid | x |  | Văn bản của phiếu trình (btnn.workflow_approval_document.id) |
| 3 | `version_no` | integer | x |  | Số phiên bản, từ 0 (bản PDF gốc), tăng dần theo từng lần đóng dấu |
| 4 | `kind` | varchar(10) | x |  | BASE bản PDF gốc, INITIAL có ảnh ký nháy, SIGNED có khung ký số mô phỏng |
| 5 | `level_no` | integer |  |  | Cấp phê duyệt đã đóng dấu tạo phiên bản này; trống với bản gốc |
| 6 | `file_id` | uuid | x |  | Tệp PDF của phiên bản (admin.file_object.id); bản gốc là tệp PDF tải lên thì dùng lại chính tệp đó |
| 7 | `signer_id` | uuid |  |  | Người đóng dấu (admin.account.id) |
| 8 | `signed_at` | timestamptz |  |  | Thời điểm đóng dấu |
| 9 | `is_simulated` | boolean | x | false | true nghĩa là KHÔNG có chữ ký số thật nào được áp lên văn bản (khung ký số mô phỏng) |
| 10 | `status` | varchar(10) | x | 'ACTIVE' | ACTIVE đang hiệu lực, REVOKED đã bị gỡ khi cấp phê duyệt đó được thu hồi |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_workflow_file_version`: `(approval_document_id, version_no)`
- Khóa ngoại `workflow_file_version_document_id_fkey`: `(approval_document_id)` → [`btnn.workflow_approval_document`](#btnn-workflow-approval-document) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_workflow_file_version_kind`: `(((kind) = ANY ((ARRAY['BASE', 'INITIAL', 'SIGNED']))))`
- Ràng buộc `ck_workflow_file_version_no`: `(((version_no >= 0) AND ((level_no IS NULL) OR (level_no >= 1))))`
- Ràng buộc `ck_workflow_file_version_status`: `(((status) = ANY ((ARRAY['ACTIVE', 'REVOKED']))))`
- Chỉ mục `ix_workflow_file_version_file`: `(file_id)`

<a id="btnn-workflow-history"></a>

##### `btnn.workflow_history`

Lịch sử xử lý DUY NHẤT của BTNN: thao tác phân công, trình / phê duyệt / từ chối / thu hồi, ký số, đổi trạng thái của hồ sơ YCBT, quyết định, đề nghị kinh phí, hồ sơ hoàn trả và hồ sơ quản lý nhà nước; đối tượng xác định bằng (owner_type, owner_id)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `owner_type` | varchar(40) | x |  | Bảng của đối tượng phát sinh thao tác: claim, claim_decision, funding_request, reimbursement hoặc bảng nghiệp vụ quản lý (guidance_case...) |
| 3 | `owner_id` | uuid | x |  | Id đối tượng (btnn.<owner_type>.id); không khóa ngoại vì đa hình |
| 4 | `approval_id` | uuid |  |  | Phiếu trình (btnn.workflow_approval.id) mà thao tác thuộc về; trống ở thao tác không nằm trong một phiếu trình |
| 5 | `assignment_id` | uuid |  |  | Lượt phân công (btnn.workflow_assignment.id) mà thao tác thuộc về; thu hồi phân công xóa lượt nên cột trở thành trống |
| 6 | `action_code` | varchar(50) | x |  | Mã thao tác |
| 7 | `from_status` | varchar(50) |  |  | Trạng thái trước thao tác |
| 8 | `to_status` | varchar(50) |  |  | Trạng thái sau thao tác |
| 9 | `unit_id` | uuid |  |  | Đơn vị thực hiện hoặc đơn vị nhận của thao tác (admin.org_unit.id), nếu có |
| 10 | `scope` | varchar(50) |  |  | Dòng thời gian chứa dòng này ở hồ sơ hoàn trả: TLHD (Quyết định thành lập), HOAN_TRA (Quyết định hoàn trả), HO_SO (chung); trống ở đối tượng khác |
| 11 | `actor_id` | uuid |  |  | admin.account.id của người thực hiện |
| 12 | `actor_name` | varchar(255) |  |  | Họ tên người thực hiện, chụp lại lúc ghi |
| 13 | `note` | text |  |  | Nội dung chi tiết, ý kiến hoặc lý do |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Khóa ngoại `workflow_history_approval_id_fkey`: `(approval_id)` → [`btnn.workflow_approval`](#btnn-workflow-approval) `(id)` ON DELETE SET NULL
- Khóa ngoại `workflow_history_assignment_id_fkey`: `(assignment_id)` → [`btnn.workflow_assignment`](#btnn-workflow-assignment) `(id)` ON DELETE SET NULL
- Chỉ mục `ix_workflow_history_owner`: `(owner_type, owner_id, created_at)`
- Chỉ mục `ixf_workflow_history_approval_id`: `(approval_id)`
- Chỉ mục `ixf_workflow_history_assignment_id`: `(assignment_id)`

#### 3.3.3. Cấu hình luồng phân công/ký duyệt BTNN - `BTNN_LUONG_TIEP_NHAN`

| Bảng | Mô tả |
|---|---|
| [`btnn.intake_flow`](#btnn-intake-flow) | Cấu hình luồng BTNN: luồng Phân công (flow_type = ASSIGNMENT, bước 1 là nơi tiếp nhận) hoặc luồng Ký duyệt (APPROVAL, cấp 1 sát cán bộ chủ trì), áp dụng cho một hay nhiều nghiệp vụ [FLOW_BUSINESS] |
| [`btnn.intake_flow_step`](#btnn-intake-flow-step) | Các bước của một phiên bản luồng: luồng Phân công thì bước 1 là nơi tiếp nhận, luồng Ký duyệt thì cấp 1 là cấp sát cán bộ chủ trì |
| [`btnn.intake_flow_step_unit`](#btnn-intake-flow-step-unit) | Đơn vị của bước luồng tiếp nhận; bước có dòng ở đây là bước theo đơn vị, nhiều dòng là HOẶC |
| [`btnn.intake_flow_step_position`](#btnn-intake-flow-step-position) | Chức vụ xử lý của bước luồng tiếp nhận; cán bộ có bất kỳ chức vụ nào cũng xử lý được |
| [`btnn.intake_flow_step_group`](#btnn-intake-flow-step-group) | Nhóm người dùng xử lý của bước luồng tiếp nhận; cán bộ thuộc bất kỳ nhóm nào cũng xử lý được |
| [`btnn.intake_flow_business`](#btnn-intake-flow-business) | Nghiệp vụ [FLOW_BUSINESS] mà một luồng áp dụng; một luồng chọn nhiều nghiệp vụ, mỗi nghiệp vụ chỉ có một luồng ĐANG HOẠT ĐỘNG cùng loại cho mỗi đơn vị gốc (service kiểm) |
| [`btnn.intake_flow_version`](#btnn-intake-flow-version) | Phiên bản cấu hình của luồng: chỉ sửa BƯỚC có thay đổi mới sinh phiên bản mới, phiên bản cũ hết hiệu lực nhưng bước của nó được giữ nguyên cho hồ sơ/phiếu đã vào luồng |

<a id="btnn-intake-flow"></a>

##### `btnn.intake_flow`

Cấu hình luồng BTNN: luồng Phân công (flow_type = ASSIGNMENT, bước 1 là nơi tiếp nhận) hoặc luồng Ký duyệt (APPROVAL, cấp 1 sát cán bộ chủ trì), áp dụng cho một hay nhiều nghiệp vụ [FLOW_BUSINESS]

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `code` | varchar(50) | x |  | Mã luồng LTN-YYYY-NNN, hệ thống tự sinh |
| 3 | `name` | varchar(255) | x |  | Tên luồng tiếp nhận |
| 4 | `first_node_key` | varchar(80) | x |  | Kiểu nút của bước gốc (luồng Phân công: bước 1; Ký duyệt: cấp cuối): TYPE:<mã loại tổ chức> hoặc UNIT; chỉ để hiển thị, việc bắt trùng do service kiểm theo giao tập đơn vị |
| 5 | `status` | varchar(20) | x | 'ACTIVE' | Trạng thái: ACTIVE Hoạt động, SUSPENDED Tạm ngưng |
| 6 | `note` | varchar(1000) |  |  | Ghi chú |
| 7 | `flow_type` | varchar(20) | x | 'ASSIGNMENT' | Loại luồng: ASSIGNMENT Phân công, APPROVAL Ký duyệt; một luồng chỉ một loại |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_intake_flow_code`: `(code)`
- Ràng buộc `ck_intake_flow_flow_type`: `(((flow_type) = ANY ((ARRAY['ASSIGNMENT', 'APPROVAL']))))`
- Ràng buộc `ck_intake_flow_status`: `(((status) = ANY (ARRAY['ACTIVE', 'SUSPENDED'])))`

<a id="btnn-intake-flow-step"></a>

##### `btnn.intake_flow_step`

Các bước của một phiên bản luồng: luồng Phân công thì bước 1 là nơi tiếp nhận, luồng Ký duyệt thì cấp 1 là cấp sát cán bộ chủ trì

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `flow_id` | uuid | x |  | Luồng tiếp nhận (btnn.intake_flow.id) |
| 3 | `step_order` | integer | x |  | Thứ tự bước trong phiên bản, từ 1 |
| 4 | `node_kind` | varchar(10) | x |  | Kiểu nút: TYPE chỉ chọn loại tổ chức, UNIT đã chọn đơn vị cụ thể (ở btnn.intake_flow_step_unit) |
| 5 | `org_type` | varchar(30) |  |  | Loại cơ quan - mã giá trị [DM_57], kiểm ở service; bắt buộc khi TYPE, khi UNIT là loại chung của các đơn vị đã chọn (trống nếu khác loại) |
| 6 | `requires_signature` | boolean | x | false | Chỉ có nghĩa ở luồng Ký duyệt (service kiểm): lãnh đạo cấp này Phê duyệt và ký số các văn bản đính kèm phiếu trình (chế độ BYPASS thì ký giả lập) |
| 7 | `version_no` | integer | x | 1 | Phiên bản luồng (btnn.intake_flow_version.version_no) mà bước thuộc về; bước của phiên bản đã hết hiệu lực là bất biến |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_intake_flow_step_order`: `(flow_id, version_no, step_order)`
- Khóa ngoại `intake_flow_step_flow_id_fkey`: `(flow_id)` → [`btnn.intake_flow`](#btnn-intake-flow) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_intake_flow_step_kind`: `(((node_kind) = ANY (ARRAY['TYPE', 'UNIT'])))`
- Ràng buộc `ck_intake_flow_step_node`: `(((((node_kind) = 'TYPE') AND (org_type IS NOT NULL)) OR ((node_kind) = 'UNIT')))`
- Ràng buộc `ck_intake_flow_step_order`: `((step_order >= 1))`
- Ràng buộc `ck_intake_flow_step_version`: `((version_no >= 1))`

<a id="btnn-intake-flow-step-unit"></a>

##### `btnn.intake_flow_step_unit`

Đơn vị của bước luồng tiếp nhận; bước có dòng ở đây là bước theo đơn vị, nhiều dòng là HOẶC

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `step_id` 🔑 | uuid | x |  | Bước luồng (btnn.intake_flow_step.id) |
| 2 | `unit_id` 🔑 | uuid | x |  | Đơn vị - admin.org_unit.id, kiểm ở service (không khóa ngoại xuyên schema) |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(step_id, unit_id)`
- Khóa ngoại `intake_flow_step_unit_step_id_fkey`: `(step_id)` → [`btnn.intake_flow_step`](#btnn-intake-flow-step) `(id)` ON DELETE CASCADE

<a id="btnn-intake-flow-step-position"></a>

##### `btnn.intake_flow_step_position`

Chức vụ xử lý của bước luồng tiếp nhận; cán bộ có bất kỳ chức vụ nào cũng xử lý được

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `step_id` 🔑 | uuid | x |  | Bước luồng (btnn.intake_flow_step.id) |
| 2 | `position_code` 🔑 | varchar(50) | x |  | Chức vụ - mã giá trị [DM_58], kiểm ở service |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(step_id, position_code)`
- Khóa ngoại `intake_flow_step_position_step_id_fkey`: `(step_id)` → [`btnn.intake_flow_step`](#btnn-intake-flow-step) `(id)` ON DELETE CASCADE

<a id="btnn-intake-flow-step-group"></a>

##### `btnn.intake_flow_step_group`

Nhóm người dùng xử lý của bước luồng tiếp nhận; cán bộ thuộc bất kỳ nhóm nào cũng xử lý được

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `step_id` 🔑 | uuid | x |  | Bước luồng (btnn.intake_flow_step.id) |
| 2 | `user_group_id` 🔑 | uuid | x |  | Nhóm người dùng - admin.user_group.id, kiểm ở service (không khóa ngoại xuyên schema) |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(step_id, user_group_id)`
- Khóa ngoại `intake_flow_step_group_step_id_fkey`: `(step_id)` → [`btnn.intake_flow_step`](#btnn-intake-flow-step) `(id)` ON DELETE CASCADE

<a id="btnn-intake-flow-business"></a>

##### `btnn.intake_flow_business`

Nghiệp vụ [FLOW_BUSINESS] mà một luồng áp dụng; một luồng chọn nhiều nghiệp vụ, mỗi nghiệp vụ chỉ có một luồng ĐANG HOẠT ĐỘNG cùng loại cho mỗi đơn vị gốc (service kiểm)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `flow_id` 🔑 | uuid | x |  | Luồng (btnn.intake_flow.id) |
| 2 | `business_code` 🔑 | varchar(50) | x |  | Mã nghiệp vụ [FLOW_BUSINESS]: TN_XDCQ, TN_YCBT, XDCQ, GQ_YCBT, TOA_AN, QD_GQBT, KINH_PHI, HOAN_TRA |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(flow_id, business_code)`
- Khóa ngoại `intake_flow_business_flow_id_fkey`: `(flow_id)` → [`btnn.intake_flow`](#btnn-intake-flow) `(id)` ON DELETE CASCADE
- Chỉ mục `ix_intake_flow_business_code`: `(business_code)`

<a id="btnn-intake-flow-version"></a>

##### `btnn.intake_flow_version`

Phiên bản cấu hình của luồng: chỉ sửa BƯỚC có thay đổi mới sinh phiên bản mới, phiên bản cũ hết hiệu lực nhưng bước của nó được giữ nguyên cho hồ sơ/phiếu đã vào luồng

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `flow_id` | uuid | x |  | Luồng (btnn.intake_flow.id) |
| 3 | `version_no` | integer | x |  | Số phiên bản, từ 1, tăng dần theo từng luồng |
| 4 | `effective_from` | timestamptz | x |  | Hiệu lực từ: hồ sơ vào luồng (hoặc phiếu trình) từ thời điểm này dùng phiên bản này |
| 5 | `effective_to` | timestamptz |  |  | Hết hiệu lực từ; trống là phiên bản ĐANG áp dụng (mỗi luồng có đúng một dòng trống, service khóa luồng khi lưu để giữ điều đó) |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Duy nhất `uq_intake_flow_version`: `(flow_id, version_no)`
- Khóa ngoại `intake_flow_version_flow_id_fkey`: `(flow_id)` → [`btnn.intake_flow`](#btnn-intake-flow) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_intake_flow_version_no`: `((version_no >= 1))`

#### 3.3.4. Giải quyết yêu cầu bồi thường - `BTNN_GIAI_QUYET`

Tiến trình phục hồi danh dự nhập ở màn chi tiết vụ việc; claim_code_alias giữ ánh xạ mã PHDD- cũ sang hồ sơ BT- sau khi gộp.

| Bảng | Mô tả |
|---|---|
| [`btnn.claim_honour`](#btnn-claim-honour) | Tiến trình phục hồi danh dự của vụ việc YCBT - bốn bước Stepper của MH04 |
| [`btnn.claim_honour_postponement`](#btnn-claim-honour-postponement) | Các lần hoãn phục hồi danh dự của vụ việc (người bị thiệt hại đề nghị chưa thực hiện) kèm lần Tiếp tục thực hiện tương ứng; lần mới nhất chưa có resumed_on là lần đang hoãn |
| [`btnn.claim_code_alias`](#btnn-claim-code-alias) | Ánh xạ mã hồ sơ cũ (PHDD- đã gộp về BT-) sang hồ sơ hiện hành, để mở đúng vụ việc từ liên kết, email, vết kiểm toán cũ |

<a id="btnn-claim-honour"></a>

##### `btnn.claim_honour`

Tiến trình phục hồi danh dự của vụ việc YCBT - bốn bước Stepper của MH04

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  |  |
| 2 | `claim_id` | uuid | x |  |  |
| 3 | `notice_no` | varchar(50) |  |  |  |
| 4 | `notice_date` | date |  |  |  |
| 5 | `notice_sent_date` | date |  |  |  |
| 6 | `notice_signer` | varchar(255) |  |  |  |
| 7 | `notice_signer_title` | varchar(255) |  |  |  |
| 8 | `planned_press_level` | varchar(50) |  |  | Cấp cơ quan quản lý báo chí DỰ KIẾN [PRESS_LEVEL]; press_level là cấp THỰC TẾ đã đăng |
| 9 | `planned_press_name` | varchar(255) |  |  |  |
| 10 | `planned_press_issues` | integer |  |  |  |
| 11 | `planned_portal` | boolean | x | true |  |
| 12 | `planned_commune_post` | boolean | x | false |  |
| 13 | `notice_recipients` | varchar(255) |  |  | Nơi nhận thông báo [HONOUR_RECIPIENT], nhiều giá trị ngăn bằng dấu phẩy - đây là ô tick đa chọn |
| 14 | `notice_saved_at` | timestamptz |  |  |  |
| 15 | `feedback_result` | varchar(50) |  |  | Ý kiến của người bị thiệt hại [HONOUR_FEEDBACK]: DONG_Y, KHONG_DONG_Y, TAM_HOAN, TU_CHOI, Y_KIEN_KHAC (KHONG_Y_KIEN chỉ còn ở dữ liệu cũ) |
| 16 | `feedback_date` | date |  |  |  |
| 17 | `feedback_channel` | varchar(50) |  |  |  |
| 18 | `feedback_content` | text |  |  |  |
| 19 | `feedback_saved_at` | timestamptz |  |  |  |
| 20 | `press_level` | varchar(50) |  |  |  |
| 21 | `press_name` | varchar(255) |  |  |  |
| 22 | `press_issues` | integer |  |  |  |
| 23 | `press_issue_detail` | varchar(500) |  |  |  |
| 24 | `portal_published` | boolean | x | true |  |
| 25 | `commune_posted` | boolean | x | false |  |
| 26 | `execution_saved_at` | timestamptz |  |  |  |
| 27 | `completed_at` | timestamptz |  |  |  |
| 28 | `feedback_option_content` | text |  |  | Trường riêng của ý kiến phản hồi đang chọn: Nội dung đề xuất điều chỉnh (KHONG_DONG_Y), Lý do đề nghị tạm hoãn (TAM_HOAN) hoặc Nội dung ý kiến của người bị thiệt hại (Y_KIEN_KHAC); các ý kiến khác để trống |
| 29 | `commune_recipient` | varchar(255) |  |  | Gửi cho UBND cấp xã nơi người bị thiệt hại cư trú (Điều 59, khi Đăng báo): Đơn vị nhận |
| 30 | `commune_received_date` | date |  |  | Gửi cho UBND cấp xã nơi người bị thiệt hại cư trú (Điều 59, khi Đăng báo): Ngày nhận |
| 31 | `apology_agency` | varchar(255) |  |  | Cơ quan tổ chức buổi trực tiếp xin lỗi (Điều 58); chỉ có khi hồ sơ có trực tiếp xin lỗi và cải chính công khai |
| 32 | `apology_date` | date |  |  | Ngày tổ chức thực tế buổi trực tiếp xin lỗi |
| 33 | `apology_place` | varchar(255) |  |  | Địa điểm tổ chức buổi trực tiếp xin lỗi |
| 34 | `apology_agency_reps` | jsonb |  |  | Thành phần tham gia a) Đại diện các cơ quan: mảng {fullName, position, unit}, dòng trống bị bỏ khi lưu |
| 35 | `apology_requester_reps` | jsonb |  |  | Thành phần tham gia b) Người yêu cầu bồi thường / người đại diện: mảng {fullName, idDocNo, address}, tối thiểu 01 dòng có họ tên |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `claim_honour_claim_id_key`: `(claim_id)`
- Khóa ngoại `claim_honour_claim_id_fkey`: `(claim_id)` → [`btnn.claim`](#btnn-claim) `(id)`

<a id="btnn-claim-honour-postponement"></a>

##### `btnn.claim_honour_postponement`

Các lần hoãn phục hồi danh dự của vụ việc (người bị thiệt hại đề nghị chưa thực hiện) kèm lần Tiếp tục thực hiện tương ứng; lần mới nhất chưa có resumed_on là lần đang hoãn

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `claim_id` | uuid | x |  | Hồ sơ BT- có nhánh Phục hồi danh dự |
| 3 | `seq_no` | integer | x |  | Lần hoãn thứ N của vụ việc, tăng dần từ 1 |
| 4 | `reason` | text | x |  | Lý do đề nghị chưa thực hiện (không có Từ ngày, Đến ngày) |
| 5 | `step_before` | varchar(30) | x |  | Bước của tiến trình tại thời điểm hoãn, dùng để khôi phục khi tiếp tục: PHAN_HOI (Chờ ý kiến phản hồi) |
| 6 | `postponed_by_name` | varchar(255) |  |  | Người cập nhật lần hoãn |
| 7 | `postponed_at` | timestamptz | x |  | Thời điểm cập nhật lần hoãn |
| 8 | `resumed_on` | date |  |  | Ngày tiếp tục thực hiện (không lớn hơn ngày nhập); trống khi đang hoãn |
| 9 | `resume_reason` | text |  |  | Lý do / nội dung tiếp tục thực hiện |
| 10 | `resumed_by_name` | varchar(255) |  |  | Người cập nhật lần tiếp tục |
| 11 | `resumed_at` | timestamptz |  |  | Thời điểm cập nhật lần tiếp tục |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_claim_honour_postponement`: `(claim_id, seq_no)`
- Khóa ngoại `claim_honour_postponement_claim_id_fkey`: `(claim_id)` → [`btnn.claim`](#btnn-claim) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_chp_seq_no`: `((seq_no >= 1))`

<a id="btnn-claim-code-alias"></a>

##### `btnn.claim_code_alias`

Ánh xạ mã hồ sơ cũ (PHDD- đã gộp về BT-) sang hồ sơ hiện hành, để mở đúng vụ việc từ liên kết, email, vết kiểm toán cũ

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `old_code` | varchar(50) | x |  | Mã hồ sơ cũ (PHDD-yyyy-xxx); duy nhất |
| 3 | `claim_id` | uuid | x |  | Hồ sơ hiện hành (mã BT-) mà mã cũ trỏ tới (btnn.claim.id) |
| 4 | `old_claim_id` | uuid |  |  | Dòng hồ sơ cũ mang mã cũ (btnn.claim.id, đã xóa mềm sau khi gộp); liên kết lưu theo UUID dòng cũ tra bằng cột này |
| 5 | `old_case_code` | varchar(50) |  |  | Mã vụ việc VVBT- của dòng cũ trước khi gộp |
| 6 | `reason` | varchar(30) | x | 'PHDD_MERGE' | Lý do ánh xạ, vd PHDD_MERGE (gộp vụ việc PHDD- vào hồ sơ BT-) |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Duy nhất `uq_claim_code_alias_old_code`: `(old_code)`
- Khóa ngoại `claim_code_alias_claim_id_fkey`: `(claim_id)` → [`btnn.claim`](#btnn-claim) `(id)`
- Khóa ngoại `claim_code_alias_old_claim_id_fkey`: `(old_claim_id)` → [`btnn.claim`](#btnn-claim) `(id)`
- Chỉ mục `ix_claim_code_alias_claim`: `(claim_id)`
- Chỉ mục `ix_claim_code_alias_old_claim`: `(old_claim_id)`

#### 3.3.5. Quyết định giải quyết bồi thường - `BTNN_QUYET_DINH`

| Bảng | Mô tả |
|---|---|
| [`btnn.claim_decision`](#btnn-claim-decision) | Quyết định giải quyết bồi thường và hai loại quyết định phát sinh sau ban hành (hủy, sửa chữa bổ sung) |
| [`btnn.claim_decision_request`](#btnn-claim-decision-request) | Yêu cầu Hủy QĐ / Sửa chữa, bổ sung QĐ trình Lãnh đạo trên quyết định đã ban hành; có hiệu lực khi cấp cuối phê duyệt |
| [`btnn.claim_decision_damage`](#btnn-claim-decision-damage) | Từng loại thiệt hại của một quyết định: mức đề nghị trong hồ sơ gốc và số tiền duyệt cấp |
| [`btnn.claim_decision_amendment`](#btnn-claim-decision-amendment) | Nội dung hiện hành do một lần Sửa chữa, bổ sung QĐ đề xuất (MH05c), lưu cùng phiếu trình; cấp cuối ban hành thì áp lên quyết định gốc (applied_at) |
| [`btnn.claim_decision_amendment_damage`](#btnn-claim-decision-amendment-damage) | Mức bồi thường từng mục chi tiết [DM_27] trong nội dung đề xuất của một lần Sửa chữa, bổ sung QĐ; các cột còn lại của dòng (mức đề xuất, mức xác minh, giá trị nguồn) giữ ở claim_decision_damage |
| [`btnn.claim_decision_validity_log`](#btnn-claim-decision-validity-log) | Lịch sử cập nhật hiệu lực của Quyết định giải quyết bồi thường: thời điểm, người cập nhật, trạng thái trước / sau, lý do; hiển thị ở Khối Lịch sử cập nhật hiệu lực của màn chi tiết |
| [`btnn.claim_decision_validity_doc`](#btnn-claim-decision-validity-doc) | Tài liệu đính kèm của một lần cập nhật hiệu lực Quyết định giải quyết bồi thường - mỗi dòng một tài liệu |

<a id="btnn-claim-decision"></a>

##### `btnn.claim_decision`

Quyết định giải quyết bồi thường và hai loại quyết định phát sinh sau ban hành (hủy, sửa chữa bổ sung)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `claim_id` | uuid | x |  | Vụ việc yêu cầu bồi thường gốc |
| 3 | `decision_type` | varchar(50) | x |  | Loại quyết định [DECISION_TYPE] |
| 4 | `status` | varchar(50) | x | 'CHO_DUYET' | Trạng thái quyết định [DECISION_STATUS]: CHO_DUYET, BI_TRA_LAI, CHO_BAN_HANH, DA_BAN_HANH, DA_HUY |
| 5 | `issuing_unit_id` | uuid |  |  | admin.org_unit.id của đơn vị ban hành |
| 6 | `issuing_unit_name` | varchar(255) |  |  | Tên đơn vị ban hành chụp lại lúc lưu - đơn vị đổi tên thì văn bản đã ban hành không được đổi theo |
| 7 | `issuing_unit_code` | varchar(50) |  |  | Mã đơn vị ban hành, cũng là org_code của sổ văn bản trong admin.doc_number_sequence |
| 8 | `book_year` | integer |  |  | Năm sổ văn bản; sổ = đơn vị ban hành + loại quyết định + năm, không có bảng sổ riêng |
| 9 | `signer_account_id` | uuid |  |  | admin.account.id của lãnh đạo ký ban hành |
| 10 | `signer_name` | varchar(255) |  |  | Họ tên người ký, chụp lại lúc trình ký |
| 11 | `signer_title` | varchar(255) |  |  | Chức vụ người ký, in vào khối chữ ký của văn bản |
| 12 | `decision_no` | varchar(50) |  |  | Số quyết định cán bộ nhập khi Ban hành; chỉ kiểm trùng trong cùng cơ quan ban hành |
| 13 | `decision_date` | date |  |  | Ngày quyết định |
| 14 | `effective_date` | date |  |  | Ngày có hiệu lực thi hành - Điều 3 của biểu mẫu |
| 15 | `file_id` | uuid |  |  | Tệp Quyết định đã ký, cán bộ đính kèm khi Ban hành |
| 16 | `extra_basis` | text |  |  | Căn cứ ban hành cán bộ nhập thêm ngoài bảng văn bản căn cứ |
| 17 | `requester_name` | varchar(255) |  |  | Họ và tên người yêu cầu bồi thường |
| 18 | `province_code` | varchar(100) |  |  | Tỉnh/Thành phố của người yêu cầu |
| 19 | `ward_code` | varchar(100) |  |  | Phường/Xã của người yêu cầu |
| 20 | `address` | varchar(1000) |  |  | Địa chỉ chi tiết của người yêu cầu |
| 21 | `total_amount` | numeric(18,0) | x | 0 | Tổng số tiền bồi thường, bằng tổng cột Số tiền duyệt cấp của bảng con |
| 22 | `advance_amount` | numeric(18,0) | x | 0 | Số tiền bồi thường đã tạm ứng |
| 23 | `reference_amount` | numeric(18,0) |  |  | Tổng số tiền bồi thường thống nhất lúc lập quyết định - mốc để cảnh báo chênh lệch số liệu |
| 24 | `adjustment_reason` | text |  |  | Lý do điều chỉnh số liệu kinh phí; bắt buộc khi total_amount khác reference_amount |
| 25 | `payment_method` | varchar(50) |  |  | Phương thức chi trả tiền bồi thường [DM_28] |
| 26 | `recipient_name` | varchar(255) |  |  | Họ và tên người nhận tiền bồi thường |
| 27 | `recipient_id_doc_no` | varchar(50) |  |  | Số giấy tờ thân nhân người nhận |
| 28 | `recipient_address` | varchar(1000) |  |  | Địa chỉ chi tiết người nhận |
| 29 | `bank_account_no` | varchar(50) |  |  | Số tài khoản nhận tiền |
| 30 | `bank_account_name` | varchar(255) |  |  | Chủ tài khoản |
| 31 | `bank_name` | varchar(255) |  |  | Tên ngân hàng |
| 32 | `bank_branch` | varchar(255) |  |  | Chi nhánh ngân hàng |
| 33 | `origin_decision_id` | uuid |  |  | Quyết định gốc bị hủy hoặc được sửa chữa, bổ sung; NULL với quyết định giải quyết bồi thường |
| 34 | `cancel_reason` | text |  |  | Lý do hủy quyết định (Điều 2 của quyết định hủy) - lưu khi yêu cầu Hủy QĐ được phê duyệt |
| 35 | `amendment_content` | text |  |  | Nội dung sửa chữa, bổ sung - Điều 1 của Mẫu 12/BTNN |
| 36 | `handler_id` | uuid |  |  | admin.account.id của cán bộ lập quyết định |
| 37 | `handler_name` | varchar(255) |  |  | Họ tên cán bộ xử lý, chụp lại lúc lập |
| 38 | `submitted_at` | timestamptz |  |  | Thời điểm trình ký |
| 39 | `issued_at` | timestamptz |  |  | Thời điểm ban hành |
| 40 | `rejected_at` | timestamptz |  |  | Thời điểm lãnh đạo từ chối phê duyệt |
| 41 | `rejected_by_name` | varchar(255) |  |  | Họ tên lãnh đạo đã từ chối |
| 42 | `rejection_reason` | text |  |  | Ý kiến chỉ đạo / lý do từ chối |
| 43 | `issuing_unit_short_name` | varchar(100) |  |  | Chữ viết tắt cơ quan ban hành, chốt lúc lập quyết định; phần đuôi của số ký hiệu văn bản |
| 44 | `submit_content` | varchar(30) |  |  | Nội dung trình của phiếu đang Chờ duyệt / Bị trả lại: QUYET_DINH_GQBT, HUY_QD, SUA_CHUA_QD; rỗng ở trạng thái khác |
| 45 | `approval_id` | uuid |  |  | Phiếu trình (btnn.workflow_approval) của lần trình Quyết định GQBT gần nhất; Hủy / Sửa chữa có phiếu riêng ở claim_decision_request |
| 46 | `pending_request_id` | uuid |  |  | Yêu cầu Hủy QĐ / Sửa chữa, bổ sung đang Chờ duyệt hoặc Bị trả lại (claim_decision_request.id) |
| 47 | `effective_text` | varchar(255) |  |  | Thời điểm có hiệu lực, in vào Điều 3 của văn bản (VD "Kể từ ngày ký") |
| 48 | `recipient_relation` | varchar(255) |  |  | Quan hệ với người bị thiệt hại / người yêu cầu của người nhận tiền |
| 49 | `cash_place` | varchar(500) |  |  | Nơi nhận tiền mặt / Địa chỉ cơ quan chi trả (phương thức tiền mặt) |
| 50 | `cash_note` | varchar(500) |  |  | Giấy tờ / Biên lai / Ghi chú (phương thức tiền mặt) |
| 51 | `source_kind` | varchar(20) |  |  | Nguồn dữ liệu bảng đề xuất lúc lập: VERIFICATION (Kết quả xác minh thiệt hại) hoặc NEGOTIATION (Kết quả thương lượng) |
| 52 | `negotiation_participation` | varchar(40) |  |  | Tình trạng tham gia thương lượng [NEGOTIATION_ATTEND] chụp lúc lập quyết định; phục vụ phần Căn cứ của văn bản |
| 53 | `source_note` | varchar(500) |  |  | Ghi chú nguồn của số tiền, hệ thống tự xác định ngầm lúc lập |
| 54 | `draft_source` | varchar(10) |  |  | Văn bản dự thảo trình Lãnh đạo: SYSTEM (Mẫu 18/BTNN hệ thống sinh) hoặc UPLOAD (tệp tải lên) |
| 55 | `draft_file_id` | uuid |  |  | Tệp dự thảo cán bộ tải lên khi draft_source = UPLOAD |
| 56 | `submit_opinion` | text |  |  | Ý kiến trình Lãnh đạo, lưu làm nội dung phiếu trình |
| 57 | `final_approver_id` | uuid |  |  | Lãnh đạo phê duyệt cấp cuối (admin.account.id) |
| 58 | `final_approver_name` | varchar(255) |  |  | Họ tên Lãnh đạo phê duyệt cấp cuối, chụp lúc phê duyệt |
| 59 | `final_approved_at` | timestamptz |  |  | Thời điểm Lãnh đạo cấp cuối phê duyệt dự thảo quyết định |
| 60 | `cancelled_at` | timestamptz |  |  | Thời điểm yêu cầu Hủy QĐ được phê duyệt |
| 61 | `cancelled_by_name` | varchar(255) |  |  | Lãnh đạo phê duyệt Hủy QĐ |
| 62 | `validity` | varchar(20) |  |  | Hiệu lực sau ban hành (mã CO_HIEU_LUC, KHONG_HIEU_LUC của DECISION_STATUS) do Cán bộ xử lý cập nhật tại popup Cập nhật hiệu lực: CO_HIEU_LUC / KHONG_HIEU_LUC; trống = Đã ban hành chưa cập nhật. KHONG_HIEU_LUC là trạng thái cuối. Chỉ có nghĩa khi status = DA_BAN_HANH |
| 63 | `content_amend_seq` | integer |  |  | Lần Sửa chữa, bổ sung (claim_decision_request.seq) đã ban hành gần nhất có thay đổi dữ liệu - nguồn dòng phụ "Theo QĐ sửa chữa, bổ sung lần [n]"; trống = nội dung hiện hành theo Quyết định gốc |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `claim_decision_approval_id_fkey`: `(approval_id)` → [`btnn.workflow_approval`](#btnn-workflow-approval) `(id)`
- Khóa ngoại `claim_decision_claim_id_fkey`: `(claim_id)` → [`btnn.claim`](#btnn-claim) `(id)`
- Khóa ngoại `claim_decision_origin_decision_id_fkey`: `(origin_decision_id)` → [`btnn.claim_decision`](#btnn-claim-decision) `(id)`
- Ràng buộc `ck_claim_decision_content_amend_seq`: `((content_amend_seq >= 1))`
- Ràng buộc `ck_claim_decision_validity`: `(((validity IS NULL) OR ((validity) = ANY ((ARRAY['CO_HIEU_LUC', 'KHONG_HIEU_LUC'])))))`
- Chỉ mục `ix_claim_decision_claim`: `(claim_id)`
- Chỉ mục `ix_claim_decision_list`: `(decision_date DESC)`
- Chỉ mục `ix_claim_decision_origin`: `(origin_decision_id)`
- Chỉ mục `ix_claim_decision_status`: `(status)`
- Chỉ mục `ixf_claim_decision_approval_id`: `(approval_id)`
- Chỉ mục duy nhất `ux_claim_decision_no`: `((CASE WHEN ((decision_no IS NOT NULL) AND (decision_date IS NOT NULL) AND (is_deleted = false) AND ((status) = ANY (ARRAY['DA_BAN_HANH', 'DA_HUY']))) THEN issuing_unit_id END), (CASE WHEN ((decision_no IS NOT NULL) AND (decision_date IS NOT NULL) AND (is_deleted = false) AND ((status) = ANY (ARRAY['DA_BAN_HANH', 'DA_HUY']))) THEN decision_type END), (CASE WHEN ((decision_no IS NOT NULL) AND (decision_date IS NOT NULL) AND (is_deleted = false) AND ((status) = ANY (ARRAY['DA_BAN_HANH', 'DA_HUY']))) THEN EXTRACT(year FROM decision_date) END), (CASE WHEN ((decision_no IS NOT NULL) AND (decision_date IS NOT NULL) AND (is_deleted = false) AND ((status) = ANY (ARRAY['DA_BAN_HANH', 'DA_HUY']))) THEN decision_no END))`

<a id="btnn-claim-decision-request"></a>

##### `btnn.claim_decision_request`

Yêu cầu Hủy QĐ / Sửa chữa, bổ sung QĐ trình Lãnh đạo trên quyết định đã ban hành; có hiệu lực khi cấp cuối phê duyệt

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `decision_id` | uuid | x |  | Quyết định gốc (claim_decision.id) |
| 3 | `request_type` | varchar(20) | x |  | Loại yêu cầu = Nội dung trình: HUY_QD hoặc SUA_CHUA_QD |
| 4 | `seq` | integer | x | 1 | Lần yêu cầu thứ mấy cùng loại của quyết định, từ 1 - cột "Lần" của khối Nội dung sửa chữa, bổ sung có hiệu lực |
| 5 | `content` | text |  |  | Lý do hủy quyết định hoặc Nội dung sửa chữa, bổ sung |
| 6 | `status` | varchar(20) | x | 'CHO_DUYET' | CHO_DUYET, BI_TRA_LAI, DA_DUYET (cấp cuối đã phê duyệt), DA_RUT (cán bộ rút yêu cầu) |
| 7 | `approval_id` | uuid |  |  | Phiếu trình (btnn.workflow_approval) của lần trình gần nhất, nơi lưu văn bản dự thảo |
| 8 | `draft_source` | varchar(10) |  |  | SYSTEM (văn bản hệ thống sinh) hoặc UPLOAD (tệp tải lên) |
| 9 | `draft_file_id` | uuid |  |  | Tệp dự thảo tải lên |
| 10 | `submitted_by` | uuid |  |  | Cán bộ trình (admin.account.id) |
| 11 | `submitted_by_name` | varchar(255) |  |  | Họ tên cán bộ trình, chụp lúc trình |
| 12 | `submitted_at` | timestamptz |  |  | Thời điểm trình gần nhất |
| 13 | `returned_by_name` | varchar(255) |  |  | Lãnh đạo đã từ chối phê duyệt |
| 14 | `returned_at` | timestamptz |  |  | Thời điểm bị trả lại |
| 15 | `returned_reason` | text |  |  | Lý do từ chối phê duyệt |
| 16 | `decided_by_name` | varchar(255) |  |  | Lãnh đạo cấp cuối phê duyệt |
| 17 | `decided_at` | timestamptz |  |  | Thời điểm cấp cuối phê duyệt hoặc thời điểm rút yêu cầu |
| 18 | `validity` | varchar(20) |  |  | Hiệu lực của lần Sửa chữa, bổ sung QĐ đã ban hành: CHO_CAP_NHAT (Đã ban hành, chờ cập nhật hiệu lực), CO_HIEU_LUC, KHONG_HIEU_LUC (không áp dụng); trống với yêu cầu khác hoặc chưa ban hành |
| 19 | `validity_before` | varchar(20) |  |  | Trạng thái hiệu lực của Quyết định ngay trước khi ban hành lần sửa chữa: DA_BAN_HANH hoặc CO_HIEU_LUC; lần sửa chữa Không có hiệu lực thì Quyết định quay về giá trị này |
| 20 | `content_before` | jsonb |  |  | Nội dung hiện hành của Quyết định trước khi áp lần sửa chữa (họ tên, địa chỉ, người nhận, phương thức chi trả, Mức bồi thường từng mục) để hoàn lại khi lần sửa chữa Không có hiệu lực |
| 21 | `validity_at` | timestamptz |  |  | Thời điểm cập nhật hiệu lực của lần sửa chữa |
| 22 | `validity_by_name` | varchar(255) |  |  | Họ và tên người cập nhật hiệu lực của lần sửa chữa |
| 23 | `validity_reason` | varchar(1000) |  |  | Lý do cập nhật Không có hiệu lực của lần sửa chữa |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `claim_decision_request_approval_id_fkey`: `(approval_id)` → [`btnn.workflow_approval`](#btnn-workflow-approval) `(id)`
- Khóa ngoại `claim_decision_request_decision_id_fkey`: `(decision_id)` → [`btnn.claim_decision`](#btnn-claim-decision) `(id)`
- Ràng buộc `ck_cdr_validity`: `(((validity IS NULL) OR ((validity) = ANY ((ARRAY['CHO_CAP_NHAT', 'CO_HIEU_LUC', 'KHONG_HIEU_LUC'])))))`
- Ràng buộc `ck_cdr_validity_before`: `(((validity_before IS NULL) OR ((validity_before) = ANY ((ARRAY['DA_BAN_HANH', 'CO_HIEU_LUC'])))))`
- Ràng buộc `ck_claim_decision_request_status`: `(((status) = ANY (ARRAY['CHO_DUYET', 'BI_TRA_LAI', 'DA_DUYET', 'DA_RUT'])))`
- Ràng buộc `ck_claim_decision_request_type`: `(((request_type) = ANY (ARRAY['HUY_QD', 'SUA_CHUA_QD'])))`
- Chỉ mục `ix_claim_decision_request_decision`: `(decision_id, request_type, seq)`
- Chỉ mục `ixf_claim_decision_request_approval_id`: `(approval_id)`

<a id="btnn-claim-decision-damage"></a>

##### `btnn.claim_decision_damage`

Từng loại thiệt hại của một quyết định: mức đề nghị trong hồ sơ gốc và số tiền duyệt cấp

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `decision_id` | uuid | x |  | Quyết định chứa dòng thiệt hại |
| 3 | `damage_type_code` | varchar(50) | x |  | Loại thiệt hại [DM_27] |
| 4 | `requested_amount` | numeric(18,0) |  |  | Mức đề nghị trong hồ sơ gốc, chỉ đọc - chụp lại từ vụ việc lúc lập quyết định |
| 5 | `approved_amount` | numeric(18,0) |  |  | Mức bồi thường (đ), mặc định bằng giá trị nguồn, cho phép sửa |
| 6 | `sort_order` | integer |  |  | Thứ tự hiển thị, theo thứ tự [DM_27] |
| 7 | `damage_name` | varchar(500) |  |  | Tên dòng thiệt hại chụp lúc lập (loại thiệt hại hoặc "Thiệt hại yêu cầu bồi thường") |
| 8 | `verified_amount` | numeric(18,0) |  |  | Mức xác minh của dòng thiệt hại, chỉ đọc |
| 9 | `source_amount` | numeric(18,0) |  |  | Giá trị nguồn theo quy tắc tự động điền; dòng có approved_amount khác giá trị này được tô vàng |
| 10 | `negotiation_status` | varchar(20) |  |  | Trạng thái thương lượng của dòng (THANH_CONG, KHONG_THANH_CONG); rỗng khi nguồn là Kết quả xác minh |

- Cột kỹ thuật: `created_at`
- Khóa chính: `(id)`
- Khóa ngoại `claim_decision_damage_decision_id_fkey`: `(decision_id)` → [`btnn.claim_decision`](#btnn-claim-decision) `(id)` ON DELETE CASCADE
- Chỉ mục `ix_claim_decision_damage`: `(decision_id, sort_order)`

<a id="btnn-claim-decision-amendment"></a>

##### `btnn.claim_decision_amendment`

Nội dung hiện hành do một lần Sửa chữa, bổ sung QĐ đề xuất (MH05c), lưu cùng phiếu trình; cấp cuối ban hành thì áp lên quyết định gốc (applied_at)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `decision_id` | uuid | x |  | Quyết định gốc được sửa chữa, bổ sung |
| 3 | `request_id` | uuid | x |  | Yêu cầu Sửa chữa, bổ sung QĐ (claim_decision_request.id), mỗi yêu cầu một bản chụp; trình lại khi Bị trả lại thì ghi đè bản chụp cũ |
| 4 | `requester_name` | varchar(255) |  |  | Họ và tên người yêu cầu bồi thường |
| 5 | `address` | varchar(1000) |  |  | Địa chỉ người yêu cầu bồi thường |
| 6 | `total_amount` | numeric(18,0) | x | 0 | Tổng số tiền bồi thường (đ) = tổng Mức bồi thường các dòng ở claim_decision_amendment_damage |
| 7 | `adjustment_reason` | text |  |  | Lý do điều chỉnh; chỉ có khi có dòng Mức bồi thường khác giá trị nguồn |
| 8 | `recipient_name` | varchar(255) |  |  | Họ và tên người nhận tiền bồi thường |
| 9 | `recipient_id_doc_no` | varchar(50) |  |  | Số định danh cá nhân/CCCD người nhận |
| 10 | `payment_method` | varchar(50) |  |  | Phương thức nhận tiền [DM_28]: CHUYEN_KHOAN / TIEN_MAT |
| 11 | `bank_account_name` | varchar(255) |  |  | Chủ tài khoản (chuyển khoản) |
| 12 | `bank_account_no` | varchar(50) |  |  | Số tài khoản ngân hàng (chuyển khoản) |
| 13 | `bank_name` | varchar(255) |  |  | Tên ngân hàng (chuyển khoản) |
| 14 | `bank_branch` | varchar(255) |  |  | Chi nhánh ngân hàng (chuyển khoản, không bắt buộc) |
| 15 | `cash_place` | varchar(500) |  |  | Cơ quan / Địa chỉ chi trả tiền mặt (tiền mặt) |
| 16 | `cash_note` | varchar(500) |  |  | Số biên lai / Ghi chú chi trả (tiền mặt, không bắt buộc) |
| 17 | `data_changed` | boolean | x | false | Nội dung đề xuất có khác nội dung hiện hành lúc trình / ban hành hay không; chỉ lần có thay đổi dữ liệu mới được áp và tính là "lần [n]" (quy tắc 16) |
| 18 | `applied_at` | timestamptz |  |  | Thời điểm áp lên quyết định gốc (cấp cuối Ký duyệt hoặc Ban hành Ký ngoài); trống khi chưa ban hành hoặc không có thay đổi dữ liệu |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_claim_decision_amendment_request`: `(request_id)`
- Khóa ngoại `claim_decision_amendment_decision_id_fkey`: `(decision_id)` → [`btnn.claim_decision`](#btnn-claim-decision) `(id)`
- Khóa ngoại `claim_decision_amendment_request_id_fkey`: `(request_id)` → [`btnn.claim_decision_request`](#btnn-claim-decision-request) `(id)`
- Chỉ mục `ix_claim_decision_amendment_decision`: `(decision_id)`

<a id="btnn-claim-decision-amendment-damage"></a>

##### `btnn.claim_decision_amendment_damage`

Mức bồi thường từng mục chi tiết [DM_27] trong nội dung đề xuất của một lần Sửa chữa, bổ sung QĐ; các cột còn lại của dòng (mức đề xuất, mức xác minh, giá trị nguồn) giữ ở claim_decision_damage

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `amendment_id` | uuid | x |  | Bản chụp nội dung sửa chữa chứa dòng |
| 3 | `damage_type_code` | varchar(50) | x |  | Loại thiệt hại [DM_27], khớp claim_decision_damage.damage_type_code của quyết định |
| 4 | `approved_amount` | numeric(18,0) | x |  | Mức bồi thường (đ) của dòng trong nội dung đề xuất |
| 5 | `sort_order` | integer |  |  | Thứ tự hiển thị, theo thứ tự dòng của quyết định |

- Cột kỹ thuật: `created_at`
- Khóa chính: `(id)`
- Duy nhất `uq_claim_decision_amendment_damage`: `(amendment_id, damage_type_code)`
- Khóa ngoại `claim_decision_amendment_damage_amendment_id_fkey`: `(amendment_id)` → [`btnn.claim_decision_amendment`](#btnn-claim-decision-amendment) `(id)` ON DELETE CASCADE

<a id="btnn-claim-decision-validity-log"></a>

##### `btnn.claim_decision_validity_log`

Lịch sử cập nhật hiệu lực của Quyết định giải quyết bồi thường: thời điểm, người cập nhật, trạng thái trước / sau, lý do; hiển thị ở Khối Lịch sử cập nhật hiệu lực của màn chi tiết

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `decision_id` | uuid | x |  | Quyết định được cập nhật hiệu lực (btnn.claim_decision.id) |
| 3 | `performed_at` | timestamptz | x | now() | Thời điểm cập nhật |
| 4 | `actor_id` | uuid |  |  | Cán bộ cập nhật (admin.account.id) |
| 5 | `actor_name` | varchar(255) |  |  | Họ tên cán bộ cập nhật, chụp lúc cập nhật |
| 6 | `status_before` | varchar(20) | x |  | Trạng thái trước khi cập nhật: DA_BAN_HANH / CO_HIEU_LUC |
| 7 | `status_after` | varchar(20) | x |  | Trạng thái sau khi cập nhật: CO_HIEU_LUC / KHONG_HIEU_LUC |
| 8 | `reason` | varchar(1000) |  |  | Lý do cập nhật trạng thái (bắt buộc khi sang Không có hiệu lực, tối đa 1000 ký tự); trống khi sang Có hiệu lực |
| 9 | `request_id` | uuid |  |  | Lần Sửa chữa, bổ sung QĐ được cập nhật hiệu lực (btnn.claim_decision_request.id); trống là cập nhật hiệu lực của chính Quyết định |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `claim_decision_validity_log_decision_id_fkey`: `(decision_id)` → [`btnn.claim_decision`](#btnn-claim-decision) `(id)` ON DELETE CASCADE
- Khóa ngoại `claim_decision_validity_log_request_id_fkey`: `(request_id)` → [`btnn.claim_decision_request`](#btnn-claim-decision-request) `(id)`
- Ràng buộc `ck_cdvl_status_after`: `(((status_after) = ANY ((ARRAY['CO_HIEU_LUC', 'KHONG_HIEU_LUC']))))`
- Ràng buộc `ck_cdvl_status_before`: `(((status_before) = ANY ((ARRAY['DA_BAN_HANH', 'CO_HIEU_LUC']))))`
- Chỉ mục `ix_cdvl_request`: `(request_id)` `WHERE (request_id IS NOT NULL)`
- Chỉ mục `ix_claim_decision_validity_log`: `(decision_id, performed_at)`

<a id="btnn-claim-decision-validity-doc"></a>

##### `btnn.claim_decision_validity_doc`

Tài liệu đính kèm của một lần cập nhật hiệu lực Quyết định giải quyết bồi thường - mỗi dòng một tài liệu

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `log_id` | uuid | x |  | Lần cập nhật hiệu lực chứa tài liệu |
| 3 | `doc_name` | varchar(500) | x |  | Tên tài liệu, văn bản |
| 4 | `file_id` | uuid |  |  | Tệp đính kèm (.pdf, .doc, .docx, .jpg, .jpeg, .png, tối đa 50MB) |
| 5 | `sort_order` | integer |  |  | Thứ tự hiển thị |

- Cột kỹ thuật: `created_at`
- Khóa chính: `(id)`
- Khóa ngoại `claim_decision_validity_doc_log_id_fkey`: `(log_id)` → [`btnn.claim_decision_validity_log`](#btnn-claim-decision-validity-log) `(id)` ON DELETE CASCADE
- Chỉ mục `ix_claim_decision_validity_doc`: `(log_id, sort_order)`

#### 3.3.6. Quản lý kinh phí bồi thường - `BTNN_KINH_PHI`

| Bảng | Mô tả |
|---|---|
| [`btnn.funding_request`](#btnn-funding-request) | Đề nghị tạm ứng và đề nghị cấp kinh phí bồi thường nhà nước, gồm cả kết quả chi trả, sung quỹ và thu hồi |
| [`btnn.funding_request_item`](#btnn-funding-request-item) | Từng dòng nội dung của một đề nghị kinh phí: mức đề nghị trong hồ sơ gốc và số tiền duyệt cấp |
| [`btnn.funding_request_document`](#btnn-funding-request-document) | Tài liệu gửi kèm tờ trình đề nghị kinh phí - mỗi dòng một thành phần hồ sơ |
| [`btnn.funding_request_attachment`](#btnn-funding-request-attachment) | Bảng Tài liệu đính kèm của các khối Thông tin thông báo, Kết quả chi trả, Trả lại ngân sách nhà nước và từng lần thu hồi - mỗi dòng một tệp |
| [`btnn.funding_recovery_entry`](#btnn-funding-recovery-entry) | Các lần thu hồi kinh phí đã chi của bản ghi Chờ thu hồi - mỗi lần Lưu lần thu hồi một dòng, cộng dồn lũy kế |
| [`btnn.funding_payment_entry`](#btnn-funding-payment-entry) | Các lần chi trả của bản ghi kinh phí (Lịch sử chi trả) - mỗi lần Lưu kết quả chi trả một dòng, cộng dồn thành funding_request.paid_amount |
| [`btnn.funding_request_link`](#btnn-funding-request-link) | Liên kết bản ghi kinh phí với bản ghi Chi trả đã chốt chi của Quyết định (bản ghi chi trả thêm, Quyết định sửa chữa bổ sung giảm tiền) - SRS Kinh phí quy tắc 5a |

<a id="btnn-funding-request"></a>

##### `btnn.funding_request`

Đề nghị tạm ứng và đề nghị cấp kinh phí bồi thường nhà nước, gồm cả kết quả chi trả, sung quỹ và thu hồi

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `claim_id` | uuid | x |  | Vụ việc yêu cầu bồi thường gốc |
| 3 | `decision_id` | uuid |  |  | Quyết định giải quyết bồi thường làm căn cứ; NULL với đề nghị tạm ứng |
| 4 | `request_code` | varchar(50) | x |  | Mã đề nghị, định dạng KP-YYYY-XXX |
| 5 | `request_type` | varchar(50) | x |  | Loại đề nghị [FUNDING_TYPE] |
| 6 | `status` | varchar(50) | x | 'CHO_THONG_BAO_CHI_TRA' | Trạng thái bản ghi [FUNDING_STATUS]: CHO_THONG_BAO_CHI_TRA và DE_NGHI_CAP_BO_SUNG (chỉ Chi trả), CHO_DUYET, CHO_CHI_TRA, HOAN_THANH, SUNG_QUY_NHA_NUOC (Trả lại ngân sách nhà nước), BI_TU_CHOI (Bị trả lại), CHO_THU_HOI, DA_THU_HOI (thu hồi đủ), DA_HUY |
| 7 | `source_kind` | varchar(50) | x | 'THU_CONG' | Nguồn sinh bản ghi: THU_CONG, TU_TAM_UNG, TU_CHO_THUC_THI, TU_QUYET_DINH, TU_VU_VIEC_TOA_AN (trạng thái Chờ nhập liệu), TU_QD_SCBS (bản ghi chi trả thêm theo Quyết định sửa chữa, bổ sung) |
| 8 | `request_date` | date |  |  | Ngày lập đề nghị |
| 9 | `handler_id` | uuid |  |  | admin.account.id của cán bộ đề xuất |
| 10 | `handler_name` | varchar(255) |  |  | Họ tên cán bộ đề xuất, chụp lại lúc lập |
| 11 | `funding_agency_id` | uuid |  |  | admin.org_unit.id của cơ quan cấp phát kinh phí |
| 12 | `funding_agency_name` | varchar(255) |  |  | Tên cơ quan cấp phát chụp lại lúc lưu - đơn vị đổi tên thì tờ trình đã trình không đổi theo |
| 13 | `funding_agency_code` | varchar(50) |  |  | Mã cơ quan cấp phát kinh phí |
| 14 | `basis_decision_no` | varchar(50) |  |  | Số Quyết định làm căn cứ, chụp lại lúc chọn |
| 15 | `basis_decision_date` | date |  |  | Ngày Quyết định làm căn cứ, chụp lại lúc chọn |
| 16 | `requester_name` | varchar(255) |  |  | Họ và tên người yêu cầu bồi thường |
| 17 | `requester_role` | varchar(50) |  |  | Tư cách người yêu cầu [DM_26] |
| 18 | `province_code` | varchar(100) |  |  | Tỉnh/Thành phố của người yêu cầu |
| 19 | `ward_code` | varchar(100) |  |  | Phường/Xã của người yêu cầu |
| 20 | `address` | varchar(1000) |  |  | Địa chỉ chi tiết của người yêu cầu |
| 21 | `requested_total` | numeric(18,0) | x | 0 | Tổng mức đề nghị trong hồ sơ gốc |
| 22 | `approved_total` | numeric(18,0) | x | 0 | Tổng kinh phí duyệt cấp, bằng tổng cột Số tiền duyệt cấp của bảng con |
| 23 | `advance_paid_amount` | numeric(18,0) | x | 0 | Số tiền bồi thường đã tạm ứng |
| 24 | `net_amount` | numeric(18,0) | x | 0 | Số tiền thực nhận còn lại = Tổng duyệt cấp trừ Số đã tạm ứng; đây là số giải ngân một lần |
| 25 | `recipient_name` | varchar(255) |  |  | Họ và tên người nhận tiền bồi thường |
| 26 | `recipient_id_doc_no` | varchar(50) |  |  | Số giấy tờ thân nhân người nhận |
| 27 | `recipient_address` | varchar(1000) |  |  | Địa chỉ người nhận |
| 28 | `payment_method` | varchar(50) |  |  | Phương thức chi trả tiền bồi thường [DM_28] |
| 29 | `bank_account_no` | varchar(50) |  |  | Số tài khoản nhận tiền |
| 30 | `bank_account_name` | varchar(255) |  |  | Chủ tài khoản |
| 31 | `bank_name` | varchar(255) |  |  | Tên ngân hàng |
| 32 | `bank_branch` | varchar(255) |  |  | Chi nhánh ngân hàng |
| 33 | `proposal_content` | text |  |  | Ý kiến đề xuất / trích yếu nội dung tờ trình |
| 34 | `submitted_at` | timestamptz |  |  | Thời điểm trình phê duyệt |
| 35 | `approval_opinion` | text |  |  | Ý kiến phê duyệt tờ trình |
| 36 | `approved_at` | timestamptz |  |  | Thời điểm phê duyệt |
| 37 | `approver_name` | varchar(255) |  |  | Họ tên người phê duyệt |
| 38 | `rejected_at` | timestamptz |  |  | Thời điểm từ chối phê duyệt |
| 39 | `rejected_by_name` | varchar(255) |  |  | Họ tên người từ chối phê duyệt |
| 40 | `rejection_reason` | text |  |  | Lý do từ chối / ý kiến chỉ đạo |
| 41 | `notified_at` | date |  |  | Ngày người yêu cầu nhận thông báo chi trả - mốc bắt đầu tính hạn 03 năm theo Điều 45 Luật TNBTCNN |
| 42 | `notice_deadline` | date |  |  | Hạn nhận kinh phí = ngày nhận thông báo cộng 03 năm |
| 43 | `notice_file_id` | uuid |  |  | Tệp đầu tiên của bảng Tài liệu đính kèm khối thông báo (giữ cho nơi đọc cũ); danh sách đầy đủ ở funding_request_attachment (NOTICE) |
| 44 | `notice_note` | varchar(1000) |  |  | Ghi chú quá trình gửi và nhận thông báo |
| 45 | `paid_at` | date |  |  | Ngày thực hiện chi trả của lần chi gần nhất |
| 46 | `paid_amount` | numeric(18,0) |  |  | TỔNG ĐÃ CHI lũy kế các lần (funding_payment_entry); cũng là Số tiền đã chi thực tế - Số tiền theo Quyết định trừ Số tiền trả lại ngân sách nhà nước |
| 47 | `paid_method` | varchar(50) |  |  | Phương thức chi trả thực tế [DM_28] |
| 48 | `paid_bank_account_no` | varchar(255) |  |  | Số tài khoản chuyển lúc chi trả |
| 49 | `paid_bank_account_name` | varchar(255) |  |  | Tên chủ tài khoản nhận lúc chi trả |
| 50 | `paid_bank_name` | varchar(255) |  |  | Tên ngân hàng nhận lúc chi trả |
| 51 | `paid_bank_branch` | varchar(255) |  |  | Chi nhánh ngân hàng nhận lúc chi trả |
| 52 | `cash_receipt_no` | varchar(100) |  |  | Số biên lai nhận tiền mặt |
| 53 | `paid_note` | varchar(1000) |  |  | Ý kiến / nội dung thực hiện chi trả |
| 54 | `paid_file_id` | uuid |  |  | Tệp đầu tiên của bảng Tài liệu đính kèm khối chi trả (giữ cho nơi đọc cũ); danh sách đầy đủ ở funding_request_attachment (PAYOUT) |
| 55 | `forfeit_doc_no` | varchar(100) |  |  | Số chứng từ / quyết định sung quỹ |
| 56 | `forfeit_date` | date |  |  | Ngày nộp tiền sung quỹ |
| 57 | `forfeit_amount` | numeric(18,0) |  |  | Số tiền sung quỹ, bằng 100% số chưa chi trả |
| 58 | `forfeit_reason` | text |  |  | Căn cứ / lý do sung quỹ |
| 59 | `forfeit_file_id` | uuid |  |  | Tệp đầu tiên của bảng Tài liệu đính kèm khối trả lại ngân sách (giữ cho nơi đọc cũ); danh sách đầy đủ ở funding_request_attachment (RETURN_BUDGET) |
| 60 | `recovery_basis_type` | varchar(50) |  |  | Căn cứ thu hồi: QD_HUY (hủy quyết định) hoặc QD_SCBS (sửa chữa, bổ sung) |
| 61 | `recovery_decision_id` | uuid |  |  | Quyết định làm căn cứ phát sinh nghĩa vụ thu hồi |
| 62 | `recovery_required` | numeric(18,0) |  |  | Số tiền phải thu hồi |
| 63 | `recovery_amount` | numeric(18,0) |  |  | Số tiền đã thu hồi LŨY KẾ (tổng các lần ở funding_recovery_entry) |
| 64 | `change_decision_id` | uuid |  |  | Quyết định hủy hoặc sửa chữa, bổ sung đã làm hệ thống tự đổi trạng thái đề nghị |
| 65 | `change_decision_kind` | varchar(50) |  |  | Loại quyết định tác động [DECISION_TYPE] |
| 66 | `change_reason` | text |  |  | Lý do hủy hoặc nội dung sửa chữa, bổ sung |
| 67 | `change_amount_before` | numeric(18,0) |  |  | Số tiền trước điều chỉnh |
| 68 | `change_amount_after` | numeric(18,0) |  |  | Số tiền sau điều chỉnh |
| 69 | `change_from_status` | varchar(50) |  |  | Trạng thái trước khi hệ thống tự đổi |
| 70 | `change_to_status` | varchar(50) |  |  | Trạng thái sau khi hệ thống tự đổi |
| 71 | `changed_at` | timestamptz |  |  | Thời điểm hệ thống tự đổi trạng thái |
| 72 | `forfeit_account_no` | varchar(100) |  |  | Tài khoản trích nộp: số tài khoản / Kho bạc nhà nước nhận nộp ngân sách khi sung quỹ (không bắt buộc). |
| 73 | `forfeit_txn_ref` | varchar(100) |  |  | Mã giao dịch ngân hàng / Kho bạc hoặc số bút toán của lần nộp sung quỹ (không bắt buộc). |
| 74 | `change_doc_no` | varchar(100) |  |  | Số văn bản của Thông báo dừng giải quyết làm đổi trạng thái đề nghị (Ký ngoài không nhập thì trống) |
| 75 | `change_doc_date` | date |  |  | Ngày văn bản của Thông báo dừng giải quyết làm đổi trạng thái đề nghị |
| 76 | `change_file_id` | uuid |  |  | Tệp Thông báo dừng giải quyết làm đổi trạng thái đề nghị (admin.file_object) |
| 77 | `change_no_recover_reason` | varchar(1000) |  |  | Lý do không thu hồi kinh phí đã chi: đề nghị giữ nguyên trạng thái và lưu căn cứ để không áp dụng lại liên thông |
| 78 | `requester_id_doc_no` | varchar(50) |  |  | Số giấy tờ / mã số của người yêu cầu nhập ở MH20 Tạo QĐ tạm ứng (trống = theo vụ việc gốc) |
| 79 | `paid_recipient_name` | varchar(255) |  |  | Họ và tên người nhận thực tế khi Cập nhật chi trả (mặc định theo Quyết định / đề nghị) |
| 80 | `paid_recipient_address` | varchar(500) |  |  | Địa chỉ người nhận thực tế khi Cập nhật chi trả |
| 81 | `notice_no` | varchar(100) |  |  | Số thông báo chi trả tiền bồi thường nhập ở khối Thông tin thông báo (không bắt buộc) |
| 82 | `supplement_at` | timestamptz |  |  | Thời điểm Đề nghị cấp bổ sung kinh phí (MH08) |
| 83 | `supplement_by_name` | varchar(255) |  |  | Cán bộ đề nghị cấp bổ sung kinh phí |
| 84 | `supplement_content` | varchar(2000) |  |  | Nội dung đề nghị cấp bổ sung kinh phí |
| 85 | `supplement_file_id` | uuid |  |  | Văn bản đề nghị cấp bổ sung kinh phí (.pdf, .doc, .docx) |
| 86 | `change_record_amount_before` | numeric(18,0) |  |  | Số tiền chi trả hoặc Số tiền phải thu hồi của bản ghi TRƯỚC khi đổi theo Quyết định sửa chữa, bổ sung / Quyết định hủy |
| 87 | `change_record_amount_after` | numeric(18,0) |  |  | Số tiền chi trả hoặc Số tiền phải thu hồi của bản ghi SAU khi đổi theo Quyết định sửa chữa, bổ sung / Quyết định hủy |
| 88 | `advance_ratio` | numeric(5,2) |  |  | Tỷ lệ tạm ứng trên tổng số tiền thiệt hại (%) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `funding_request_change_decision_id_fkey`: `(change_decision_id)` → [`btnn.claim_decision`](#btnn-claim-decision) `(id)`
- Khóa ngoại `funding_request_claim_id_fkey`: `(claim_id)` → [`btnn.claim`](#btnn-claim) `(id)`
- Khóa ngoại `funding_request_decision_id_fkey`: `(decision_id)` → [`btnn.claim_decision`](#btnn-claim-decision) `(id)`
- Khóa ngoại `funding_request_recovery_decision_id_fkey`: `(recovery_decision_id)` → [`btnn.claim_decision`](#btnn-claim-decision) `(id)`
- Ràng buộc `funding_request_advance_ratio_check`: `(((advance_ratio IS NULL) OR (advance_ratio >= (0))))`
- Chỉ mục `ix_funding_request_claim`: `(claim_id, request_type)`
- Chỉ mục `ix_funding_request_deadline`: `(notice_deadline)`
- Chỉ mục `ix_funding_request_decision`: `(decision_id)`
- Chỉ mục `ix_funding_request_list`: `(request_date DESC)`
- Chỉ mục `ixf_funding_request_change_decision_id`: `(change_decision_id)`
- Chỉ mục `ixf_funding_request_recovery_decision_id`: `(recovery_decision_id)`
- Chỉ mục duy nhất `uq_funding_request_court_claim`: `((CASE WHEN (((source_kind) = 'TU_VU_VIEC_TOA_AN') AND (is_deleted = false)) THEN claim_id END))`
- Chỉ mục duy nhất `ux_funding_request_code`: `((CASE WHEN (is_deleted = false) THEN request_code END))`

<a id="btnn-funding-request-item"></a>

##### `btnn.funding_request_item`

Từng dòng nội dung của một đề nghị kinh phí: mức đề nghị trong hồ sơ gốc và số tiền duyệt cấp

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `request_id` | uuid | x |  | Đề nghị kinh phí chứa dòng nội dung |
| 3 | `damage_type_code` | varchar(50) | x |  | Loại thiệt hại [DM_27] |
| 4 | `requested_amount` | numeric(18,0) |  |  | Mức đề nghị trong hồ sơ gốc, chỉ đọc |
| 5 | `approved_amount` | numeric(18,0) |  |  | Số tiền duyệt cấp tạm ứng hoặc duyệt cấp bồi thường |
| 6 | `sort_order` | integer |  |  | Thứ tự hiển thị, theo thứ tự [DM_27] |
| 7 | `damage_name` | varchar(500) |  |  | Tên / nội dung thiệt hại của dòng thuộc nhóm VII Các thiệt hại khác (mã TH_KHAC_<hậu tố>); mục của danh mục loại thiệt hại để trống |

- Cột kỹ thuật: `created_at`
- Khóa chính: `(id)`
- Khóa ngoại `funding_request_item_request_id_fkey`: `(request_id)` → [`btnn.funding_request`](#btnn-funding-request) `(id)` ON DELETE CASCADE
- Chỉ mục `ix_funding_request_item`: `(request_id, sort_order)`

<a id="btnn-funding-request-document"></a>

##### `btnn.funding_request_document`

Tài liệu gửi kèm tờ trình đề nghị kinh phí - mỗi dòng một thành phần hồ sơ

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `request_id` | uuid | x |  | Đề nghị kinh phí chứa tài liệu |
| 3 | `doc_name` | varchar(255) | x |  | Thành phần hồ sơ / tên tài liệu |
| 4 | `file_id` | uuid |  |  | Tệp đính kèm, .pdf tối đa 20MB theo [BR-FILE-010] |
| 5 | `sort_order` | integer |  |  | Thứ tự hiển thị |

- Cột kỹ thuật: `created_at`
- Khóa chính: `(id)`
- Khóa ngoại `funding_request_document_request_id_fkey`: `(request_id)` → [`btnn.funding_request`](#btnn-funding-request) `(id)` ON DELETE CASCADE
- Chỉ mục `ix_funding_request_document`: `(request_id, sort_order)`

<a id="btnn-funding-request-attachment"></a>

##### `btnn.funding_request_attachment`

Bảng Tài liệu đính kèm của các khối Thông tin thông báo, Kết quả chi trả, Trả lại ngân sách nhà nước và từng lần thu hồi - mỗi dòng một tệp

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `request_id` | uuid | x |  | Bản ghi kinh phí chứa tài liệu |
| 3 | `section` | varchar(20) | x |  | Khối chứa tài liệu: NOTICE (thông báo chi trả), PAYOUT (kết quả chi trả), RETURN_BUDGET (trả lại ngân sách nhà nước), RECOVERY (một lần thu hồi) |
| 4 | `entry_id` | uuid |  |  | Lần thu hồi chứa tài liệu (chỉ khối RECOVERY) |
| 5 | `doc_name` | varchar(255) | x |  | Tên tài liệu, văn bản |
| 6 | `file_id` | uuid | x |  | Tệp đính kèm (.pdf, tối đa 20MB) |
| 7 | `sort_order` | integer | x | 1 | Thứ tự hiển thị trong khối |
| 8 | `payment_entry_id` | uuid |  |  | Lần chi chứa tài liệu (chỉ khối PAYOUT); trống ở dòng cũ chưa gắn lần |

- Cột kỹ thuật: `created_at`
- Khóa chính: `(id)`
- Khóa ngoại `funding_request_attachment_entry_id_fkey`: `(entry_id)` → [`btnn.funding_recovery_entry`](#btnn-funding-recovery-entry) `(id)` ON DELETE CASCADE
- Khóa ngoại `funding_request_attachment_payment_entry_id_fkey`: `(payment_entry_id)` → [`btnn.funding_payment_entry`](#btnn-funding-payment-entry) `(id)` ON DELETE CASCADE
- Khóa ngoại `funding_request_attachment_request_id_fkey`: `(request_id)` → [`btnn.funding_request`](#btnn-funding-request) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_funding_request_attachment_section`: `(((section) = ANY ((ARRAY['NOTICE', 'PAYOUT', 'RETURN_BUDGET', 'RECOVERY']))))`
- Chỉ mục `ix_funding_request_attachment`: `(request_id, section, sort_order)`
- Chỉ mục `ixf_funding_request_attachment_entry_id`: `(entry_id)`
- Chỉ mục `ixf_funding_request_attachment_payment_entry_id`: `(payment_entry_id)`

<a id="btnn-funding-recovery-entry"></a>

##### `btnn.funding_recovery_entry`

Các lần thu hồi kinh phí đã chi của bản ghi Chờ thu hồi - mỗi lần Lưu lần thu hồi một dòng, cộng dồn lũy kế

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `request_id` | uuid | x |  | Bản ghi kinh phí (Tạm ứng / Chi trả) đang thu hồi |
| 3 | `round_no` | integer | x |  | Lần thu hồi thứ N, tăng dần từ 1 |
| 4 | `recovered_at` | date | x |  | Ngày thu hồi |
| 5 | `amount` | numeric(18,0) | x |  | Số tiền thu hồi của lần này (VNĐ) |
| 6 | `pay_method` | varchar(50) |  |  | Hình thức nộp trả: CHUYEN_KHOAN hoặc TIEN_MAT (danh mục [DM_28]); trống ở lần chuyển từ dữ liệu cũ |
| 7 | `note` | varchar(1000) |  |  | Diễn giải của lần thu hồi |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Duy nhất `uq_funding_recovery_entry`: `(request_id, round_no)`
- Khóa ngoại `funding_recovery_entry_request_id_fkey`: `(request_id)` → [`btnn.funding_request`](#btnn-funding-request) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_funding_recovery_entry_amount`: `((amount > (0)))`
- Ràng buộc `ck_funding_recovery_entry_round`: `((round_no >= 1))`

<a id="btnn-funding-payment-entry"></a>

##### `btnn.funding_payment_entry`

Các lần chi trả của bản ghi kinh phí (Lịch sử chi trả) - mỗi lần Lưu kết quả chi trả một dòng, cộng dồn thành funding_request.paid_amount

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `request_id` | uuid | x |  | Bản ghi kinh phí (Tạm ứng / Chi trả) được chi |
| 3 | `round_no` | integer | x |  | Lần chi thứ N, tăng dần từ 1 |
| 4 | `paid_at` | date | x |  | Ngày thực hiện chi trả của lần này |
| 5 | `amount` | numeric(18,0) | x |  | Số tiền chi lần này (VNĐ) |
| 6 | `pay_method` | varchar(50) |  |  | Phương thức chi trả thực tế: CHUYEN_KHOAN hoặc TIEN_MAT (danh mục [DM_28]) |
| 7 | `recipient_name` | varchar(255) |  |  | Họ và tên người nhận của lần chi |
| 8 | `recipient_address` | varchar(500) |  |  | Địa chỉ người nhận của lần chi |
| 9 | `bank_account_no` | varchar(255) |  |  | Số tài khoản chuyển (chỉ khi chuyển khoản) |
| 10 | `bank_account_name` | varchar(255) |  |  | Tên chủ tài khoản nhận (chỉ khi chuyển khoản) |
| 11 | `bank_name` | varchar(255) |  |  | Tên ngân hàng nhận (chỉ khi chuyển khoản) |
| 12 | `bank_branch` | varchar(255) |  |  | Chi nhánh ngân hàng nhận (chỉ khi chuyển khoản) |
| 13 | `note` | varchar(1000) |  |  | Ý kiến / Nội dung thực hiện chi trả của lần chi |
| 14 | `actor_name` | varchar(255) |  |  | Họ tên người cập nhật chi trả (cột Người cập nhật của Lịch sử chi trả) |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Duy nhất `uq_funding_payment_entry`: `(request_id, round_no)`
- Khóa ngoại `funding_payment_entry_request_id_fkey`: `(request_id)` → [`btnn.funding_request`](#btnn-funding-request) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_funding_payment_entry_amount`: `((amount > (0)))`
- Ràng buộc `ck_funding_payment_entry_round`: `((round_no >= 1))`

<a id="btnn-funding-request-link"></a>

##### `btnn.funding_request_link`

Liên kết bản ghi kinh phí với bản ghi Chi trả đã chốt chi của Quyết định (bản ghi chi trả thêm, Quyết định sửa chữa bổ sung giảm tiền) - SRS Kinh phí quy tắc 5a

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `request_id` | uuid | x |  | Bản ghi hiển thị bảng liên kết (bản ghi chi trả thêm hoặc bản ghi bị tác động) |
| 3 | `linked_request_id` | uuid | x |  | Bản ghi Chi trả đã chốt chi được liên kết (Mã kinh phí là HyperLink mở chi tiết) |
| 4 | `link_kind` | varchar(20) | x |  | PRIOR: bản ghi đã có lúc tạo bản ghi chi trả thêm; IMPACT: bản ghi Chi trả của Quyết định giảm tiền |
| 5 | `change_decision_id` | uuid |  |  | Quyết định sửa chữa, bổ sung / Quyết định mới sau Giải quyết lại làm căn cứ |
| 6 | `sort_order` | integer | x |  | Thứ tự dòng trong bảng (STT) |
| 7 | `linked_code` | varchar(50) |  |  | Mã kinh phí của bản ghi liên kết lúc lập liên kết |
| 8 | `status_before` | varchar(50) |  |  | Trạng thái bản ghi liên kết trước khi Quyết định tác động (mã danh mục) |
| 9 | `status_after` | varchar(50) |  |  | Trạng thái bản ghi liên kết sau khi Quyết định tác động (mã danh mục) |
| 10 | `committed_amount` | numeric(18,0) | x | 0 | Số tiền đã chốt chi trả của bản ghi liên kết (VNĐ; bản ghi chưa chi là 0) |
| 11 | `recovery_required` | numeric(18,0) |  |  | Số tiền phải thu hồi của bản ghi liên kết sau lần tác động (VNĐ); null khi không thu hồi |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Khóa ngoại `funding_request_link_linked_request_id_fkey`: `(linked_request_id)` → [`btnn.funding_request`](#btnn-funding-request) `(id)` ON DELETE CASCADE
- Khóa ngoại `funding_request_link_request_id_fkey`: `(request_id)` → [`btnn.funding_request`](#btnn-funding-request) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_funding_request_link_kind`: `(((link_kind) = ANY ((ARRAY['PRIOR', 'IMPACT']))))`
- Chỉ mục `idx_funding_request_link_linked`: `(linked_request_id)`
- Chỉ mục `idx_funding_request_link_request`: `(request_id, link_kind, sort_order)`

#### 3.3.7. Xem xét trách nhiệm hoàn trả - `BTNN_HOAN_TRA`

| Bảng | Mô tả |
|---|---|
| [`btnn.reimbursement`](#btnn-reimbursement) | Hồ sơ xem xét trách nhiệm hoàn trả kinh phí bồi thường của người thi hành công vụ có lỗi |
| [`btnn.reimbursement_officer`](#btnn-reimbursement-officer) | Người thi hành công vụ chịu trách nhiệm hoàn trả trong một hồ sơ xem xét trách nhiệm hoàn trả |
| [`btnn.reimbursement_payment`](#btnn-reimbursement-payment) | Từng đợt nộp tiền hoàn trả vào ngân sách nhà nước của một cán bộ chịu trách nhiệm |
| [`btnn.reimbursement_unit`](#btnn-reimbursement-unit) | Phần đơn vị của hồ sơ hoàn trả: tách khi chốt ý kiến Hội đồng theo cơ quan trực tiếp quản lý người thi hành công vụ gây thiệt hại; mỗi phần có một Quyết định hoàn trả riêng |
| [`btnn.reimbursement_decision`](#btnn-reimbursement-decision) | Lượt trình quyết định của hồ sơ hoàn trả (QĐ thành lập Hội đồng, QĐ hoàn trả của phần đơn vị, QĐ miễn/giảm bổ sung, QĐ đình chỉ): owner của phiếu trình, nhiều lượt chờ duyệt đồng thời |
| [`btnn.reimbursement_decision_officer`](#btnn-reimbursement-decision-officer) | Cán bộ thuộc một lượt trình quyết định, kèm ảnh chụp số tiền lúc trình (QĐ miễn/giảm bổ sung) để lịch sử không đổi theo các lần sau |
| [`btnn.reimbursement_council_member`](#btnn-reimbursement-council-member) | Thành viên Hội đồng xem xét trách nhiệm hoàn trả của một hồ sơ [BR-BTNN-HT-003] |
| [`btnn.reimbursement_attachment`](#btnn-reimbursement-attachment) | Văn bản liên quan và tệp đính kèm của hồ sơ hoàn trả, dùng chung cho mọi khối của module |

<a id="btnn-reimbursement"></a>

##### `btnn.reimbursement`

Hồ sơ xem xét trách nhiệm hoàn trả kinh phí bồi thường của người thi hành công vụ có lỗi

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `claim_id` | uuid | x |  | Vụ việc yêu cầu bồi thường gốc |
| 3 | `dossier_code` | varchar(50) | x |  | Mã hồ sơ hoàn trả, định dạng HT-YYYY-NNN |
| 4 | `status` | varchar(50) | x | 'DRAFT' | Trạng thái hồ sơ hoàn trả [DM_47] |
| 5 | `handling_unit_code` | varchar(100) |  |  | Đơn vị làm việc của cán bộ xử lý (mã Trung tâm, không có thì mã Phòng ban, không có thì mã Đơn vị), chụp lại để lọc phạm vi dữ liệu mà không phải join |
| 6 | `handler_id` | uuid |  |  | admin.account.id của cán bộ khởi tạo hồ sơ |
| 7 | `handler_name` | varchar(255) |  |  | Họ tên cán bộ khởi tạo, chụp lại lúc lập |
| 8 | `claim_code` | varchar(50) |  |  | Mã vụ việc gốc, chụp lại lúc khởi tạo |
| 9 | `case_name` | varchar(255) |  |  | Tên vụ việc gốc, chụp lại lúc khởi tạo |
| 10 | `case_content` | text |  |  | Nội dung vụ việc sai phạm gây bồi thường |
| 11 | `settlement_decision_date` | date |  |  | Ngày Quyết định giải quyết bồi thường của vụ việc gốc |
| 12 | `payment_completed_date` | date |  |  | Ngày hoàn thành chi trả bồi thường - mốc đếm ngược hạn lập Hội đồng theo [BR-BTNN-HT-014] |
| 13 | `damage_field` | varchar(255) |  |  | Lĩnh vực phát sinh thiệt hại |
| 14 | `damage_act` | text |  |  | Hành vi gây thiệt hại |
| 15 | `paying_agency_name` | varchar(255) |  |  | Đơn vị chi trả bồi thường |
| 16 | `compensation_paid_total` | numeric(18,0) | x | 0 | Tổng số tiền Nhà nước đã chi trả bồi thường - trần của tổng nghĩa vụ hoàn trả [BR-BTNN-HT-006] |
| 17 | `case_code` | varchar(50) |  |  | Mã vụ việc VVBT-yyyy-xxx của vụ việc gốc (btnn.claim.case_code), chụp lại lúc khởi tạo; claim_code là Mã hồ sơ GQBT (BT-yyyy-xxx) |
| 18 | `paying_agency_id` | uuid |  |  | Đơn vị chi trả bồi thường (admin.org_unit.id), chụp từ đề nghị cấp kinh phí lúc khởi tạo; xác định cấp đơn vị chi trả khi điền Nơi nhận Mẫu 39 |
| 19 | `creating_unit_id` | uuid |  |  | Đơn vị tạo Hội đồng = đơn vị lập hồ sơ (admin.org_unit.id); phạm vi xem toàn bộ hồ sơ từ khi khởi tạo |
| 20 | `council_meeting_date` | date |  |  | Ngày họp Hội đồng (Bước 2), không lớn hơn ngày nhập |
| 21 | `council_opinion` | text |  |  | Ý kiến chung của Hội đồng xem xét trách nhiệm hoàn trả (Bước 2) |
| 22 | `opinion_concluded_at` | timestamptz |  |  | Thời điểm chốt ý kiến Hội đồng: danh sách cán bộ phân tách về phần đơn vị và Bước 2 chuyển chỉ đọc |
| 23 | `opinion_concluded_by` | uuid |  |  | Người chốt ý kiến Hội đồng (admin.account.id) |
| 24 | `identification_result` | varchar(20) | x | 'IDENTIFIED' | Kết quả xác định người thi hành công vụ gây thiệt hại ở Bước 2: IDENTIFIED (xác định được), UNIDENTIFIED (không xác định được) |
| 25 | `termination_reason` | varchar(30) |  |  | Lý do chấm dứt việc xem xét trách nhiệm hoàn trả: UNIDENTIFIED (không xác định được người thi hành), DECEASED (không còn người phải hoàn trả) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `reimbursement_claim_id_fkey`: `(claim_id)` → [`btnn.claim`](#btnn-claim) `(id)`
- Ràng buộc `ck_reimbursement_identification_result`: `(((identification_result) = ANY ((ARRAY['IDENTIFIED', 'UNIDENTIFIED']))))`
- Ràng buộc `ck_reimbursement_status_values`: `(((status) = ANY ((ARRAY['DRAFT', 'COUNCIL_REVIEW', 'COUNCIL_RETURNED', 'IN_SESSION', 'SUSPEND_REVIEW', 'SUSPEND_RETURNED', 'REVIEW_SUSPENDED', 'SPLIT', 'AWAIT_TERMINATION', 'TERMINATION_REVIEW', 'TERMINATION_RETURNED', 'TERMINATED']))))`
- Ràng buộc `ck_reimbursement_termination_reason`: `(((termination_reason IS NULL) OR ((termination_reason) = ANY ((ARRAY['UNIDENTIFIED', 'DECEASED'])))))`
- Chỉ mục `ix_reimbursement_list`: `(created_at DESC)`
- Chỉ mục `ix_reimbursement_unit`: `(handling_unit_code, status)`
- Chỉ mục `ixf_reimbursement_claim_id`: `(claim_id)`
- Chỉ mục duy nhất `ux_reimbursement_claim`: `((CASE WHEN (is_deleted = false) THEN claim_id END))`
- Chỉ mục duy nhất `ux_reimbursement_code`: `((CASE WHEN (is_deleted = false) THEN dossier_code END))`

<a id="btnn-reimbursement-officer"></a>

##### `btnn.reimbursement_officer`

Người thi hành công vụ chịu trách nhiệm hoàn trả trong một hồ sơ xem xét trách nhiệm hoàn trả

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `reimbursement_id` | uuid | x |  | Hồ sơ hoàn trả chứa cán bộ |
| 3 | `full_name` | varchar(255) | x |  | Họ và tên cán bộ gây sai phạm |
| 4 | `position` | varchar(255) |  |  | Chức vụ lúc gây sai phạm |
| 5 | `agency_id` | uuid |  |  | admin.org_unit.id của đơn vị công tác |
| 6 | `agency_name` | varchar(255) |  |  | Tên đơn vị công tác, chụp lại lúc lưu; cho nhập tay vì cán bộ có thể thuộc đơn vị ngoài hệ thống |
| 7 | `fault_level` | varchar(50) |  |  | Mức độ lỗi: VO_Y, CO_Y, CO_Y_HINH_SU [DM_48] |
| 8 | `refund_method` | varchar(50) |  |  | Phương thức hoàn trả: MOT_LAN, NHIEU_LAN [DM_49] |
| 9 | `refund_amount` | numeric(18,0) | x | 0 | Số tiền phải hoàn trả theo Quyết định hoàn trả, KHÔNG đổi khi điều chỉnh |
| 10 | `reduced_amount` | numeric(18,0) | x | 0 | Lũy kế số tiền được giảm theo [BR-BTNN-HT-009] |
| 11 | `exempted_amount` | numeric(18,0) | x | 0 | Lũy kế số tiền được miễn theo [BR-BTNN-HT-010] |
| 12 | `note` | text |  |  | Thông tin mô tả khác về trách nhiệm của cán bộ |
| 13 | `postpone_from` | date |  |  | Ngày bắt đầu hoãn đang có hiệu lực |
| 14 | `postpone_to` | date |  |  | Ngày kết thúc hoãn đang có hiệu lực |
| 15 | `sort_order` | integer |  |  | Thứ tự hiển thị trong bảng |
| 16 | `unit_id` | uuid |  |  | Phần đơn vị chứa cán bộ (btnn.reimbursement_unit.id); trống đến khi chốt ý kiến Hội đồng hoặc khi cán bộ bị đình chỉ ở Bước 2 |
| 17 | `paying_unit_id` | uuid |  |  | Cơ quan, tổ chức đang trực tiếp quản lý, sử dụng, trả lương (admin.org_unit.id): nhận Quyết định hoàn trả và thu tiền hoàn trả; mặc định là agency_id |
| 18 | `paying_unit_name` | varchar(255) |  |  | Tên cơ quan, tổ chức trả lương, chụp lại lúc nhập |
| 19 | `fault_other_content` | text |  |  | Nội dung mức độ lỗi khi mức độ lỗi là KHAC |
| 20 | `council_reduction_kind` | varchar(10) | x | 'NONE' | Ý kiến Hội đồng về giảm/miễn: NONE không giảm không miễn, REDUCE giảm mức hoàn trả, EXEMPT miễn hoàn trả |
| 21 | `council_reduced_to_amount` | numeric(18,0) |  |  | Số tiền sau giảm theo ý kiến Hội đồng; chỉ có giá trị khi council_reduction_kind = REDUCE |
| 22 | `reduction_reason` | text |  |  | Lý do giảm mức hoàn trả theo ý kiến Hội đồng |
| 23 | `exemption_reason` | text |  |  | Lý do miễn hoàn trả theo ý kiến Hội đồng |
| 24 | `postpone_condition` | text |  |  | Điều kiện hoãn thực hiện việc hoàn trả; có nội dung thì cán bộ có nhãn Hoãn hoàn trả trong khoảng postpone_from đến postpone_to |
| 25 | `status` | varchar(30) |  |  | Trạng thái chi tiết của cán bộ sau khi Quyết định hoàn trả được ban hành: COLLECTING thu tiền hoàn trả, EXEMPTED miễn hoàn trả, DONE hoàn thành, REFUND_SUSPENDED đình chỉ hoàn trả; trống thì theo trạng thái phần đơn vị hoặc hồ sơ |
| 26 | `suspended_at` | timestamptz |  |  | Thời điểm Quyết định đình chỉ đối với cán bộ được ban hành |
| 27 | `citizen_status` | varchar(20) | x | '1' | Trạng thái người thi hành công vụ gây thiệt hại theo danh mục Trạng thái của công dân [DM_59]; mã 2 (Đã chết) đi luồng Chấm dứt hoàn trả |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `reimbursement_officer_reimbursement_id_fkey`: `(reimbursement_id)` → [`btnn.reimbursement`](#btnn-reimbursement) `(id)` ON DELETE CASCADE
- Khóa ngoại `reimbursement_officer_unit_id_fkey`: `(unit_id)` → [`btnn.reimbursement_unit`](#btnn-reimbursement-unit) `(id)` ON DELETE SET NULL
- Ràng buộc `ck_reimbursement_officer_cr_kind`: `(((council_reduction_kind) = ANY ((ARRAY['NONE', 'REDUCE', 'EXEMPT']))))`
- Ràng buộc `ck_reimbursement_officer_status`: `(((status) = ANY ((ARRAY['COLLECTING', 'EXEMPTED', 'DONE', 'REFUND_SUSPENDED', 'TERMINATED', 'NO_REVIEW']))))`
- Chỉ mục `ix_reimbursement_officer`: `(reimbursement_id, sort_order)`
- Chỉ mục `ix_reimbursement_officer_paying`: `(paying_unit_id)`
- Chỉ mục `ix_reimbursement_officer_unit`: `(unit_id)`

<a id="btnn-reimbursement-payment"></a>

##### `btnn.reimbursement_payment`

Từng đợt nộp tiền hoàn trả vào ngân sách nhà nước của một cán bộ chịu trách nhiệm

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `reimbursement_id` | uuid | x |  | Hồ sơ hoàn trả chứa giao dịch |
| 3 | `officer_id` | uuid | x |  | Cán bộ đã nộp tiền |
| 4 | `paid_date` | date | x |  | Ngày nộp thực tế |
| 5 | `amount` | numeric(18,0) | x |  | Số tiền nộp đợt này |
| 6 | `entered_unit_id` | uuid |  |  | Đơn vị của người ghi nhận nộp tiền (admin.org_unit.id) |
| 7 | `entered_unit_name` | varchar(255) |  |  | Tên đơn vị ghi nhận, chụp lại lúc ghi nhận |
| 8 | `entered_by` | uuid |  |  | Người ghi nhận nộp tiền (admin.account.id) |
| 9 | `entered_at` | timestamptz |  |  | Thời điểm ghi nhận nộp tiền |
| 10 | `kind` | varchar(10) | x | 'PAY' | Loại đợt: PAY (nộp tiền hoàn trả), RETURN (trả lại tiền cho cán bộ nộp thừa; trừ vào Đã nộp) |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Khóa ngoại `reimbursement_payment_officer_id_fkey`: `(officer_id)` → [`btnn.reimbursement_officer`](#btnn-reimbursement-officer) `(id)` ON DELETE CASCADE
- Khóa ngoại `reimbursement_payment_reimbursement_id_fkey`: `(reimbursement_id)` → [`btnn.reimbursement`](#btnn-reimbursement) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_reimbursement_payment_kind`: `(((kind) = ANY ((ARRAY['PAY', 'RETURN']))))`
- Chỉ mục `ix_reimbursement_payment`: `(officer_id, paid_date)`
- Chỉ mục `ix_reimbursement_payment_dossier`: `(reimbursement_id)`

<a id="btnn-reimbursement-unit"></a>

##### `btnn.reimbursement_unit`

Phần đơn vị của hồ sơ hoàn trả: tách khi chốt ý kiến Hội đồng theo cơ quan trực tiếp quản lý người thi hành công vụ gây thiệt hại; mỗi phần có một Quyết định hoàn trả riêng

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `reimbursement_id` | uuid | x |  | Hồ sơ hoàn trả (btnn.reimbursement.id) |
| 3 | `managing_unit_id` | uuid | x |  | Cơ quan trực tiếp quản lý người thi hành công vụ gây thiệt hại (admin.org_unit.id) - căn cứ tách phần đơn vị |
| 4 | `managing_unit_name` | varchar(255) |  |  | Tên cơ quan trực tiếp quản lý, chụp lại lúc tách |
| 5 | `managing_unit_code` | varchar(50) |  |  | Mã cơ quan trực tiếp quản lý, chụp lại lúc tách |
| 6 | `issuing_unit_id` | uuid |  |  | Đơn vị ban hành Quyết định hoàn trả của phần đơn vị: lĩnh vực tố tụng hình sự là cơ quan quản lý, lĩnh vực khác là đơn vị tạo Hội đồng (admin.org_unit.id) |
| 7 | `issuing_unit_name` | varchar(255) |  |  | Tên đơn vị ban hành Quyết định hoàn trả, chụp lại lúc tách |
| 8 | `issuing_unit_code` | varchar(50) |  |  | Mã đơn vị ban hành Quyết định hoàn trả, khóa của sổ văn bản |
| 9 | `status` | varchar(30) | x | 'PENDING_REFUND' | PENDING_REFUND chờ ban hành QĐ hoàn trả, REFUND_REVIEW chờ duyệt QĐ hoàn trả, REFUND_RETURNED bị trả lại, REFUND_ISSUED đã ban hành QĐ hoàn trả; Đình chỉ hoàn trả của cả phần đơn vị được suy ra từ cán bộ |
| 10 | `sort_order` | integer | x | 1 | Thứ tự hiển thị |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_reimbursement_unit`: `(reimbursement_id, managing_unit_id)`
- Khóa ngoại `reimbursement_unit_reimbursement_id_fkey`: `(reimbursement_id)` → [`btnn.reimbursement`](#btnn-reimbursement) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_reimbursement_unit_status`: `(((status) = ANY ((ARRAY['PENDING_REFUND', 'REFUND_REVIEW', 'REFUND_RETURNED', 'REFUND_ISSUED']))))`
- Chỉ mục `ix_reimbursement_unit_issuing`: `(issuing_unit_id)`
- Chỉ mục `ix_reimbursement_unit_managing`: `(managing_unit_id)`

<a id="btnn-reimbursement-decision"></a>

##### `btnn.reimbursement_decision`

Lượt trình quyết định của hồ sơ hoàn trả (QĐ thành lập Hội đồng, QĐ hoàn trả của phần đơn vị, QĐ miễn/giảm bổ sung, QĐ đình chỉ): owner của phiếu trình, nhiều lượt chờ duyệt đồng thời

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7; là owner_id của phiếu trình khi owner_type = reimbursement_decision |
| 2 | `reimbursement_id` | uuid | x |  | Hồ sơ hoàn trả (btnn.reimbursement.id) |
| 3 | `unit_id` | uuid |  |  | Phần đơn vị của quyết định (btnn.reimbursement_unit.id); trống với quyết định cấp hồ sơ |
| 4 | `kind` | varchar(30) | x |  | COUNCIL Mẫu 33, REFUND Mẫu 36, REDUCE_SUPPLEMENT Mẫu 37, EXEMPT_SUPPLEMENT Mẫu 38, SUSPEND_DOSSIER / SUSPEND_PARTIAL / SUSPEND_OFFICER Mẫu 39 |
| 5 | `status` | varchar(20) | x |  | REVIEW chờ duyệt, RETURNED bị trả lại, ISSUED đã ban hành, CANCELLED đã hủy |
| 6 | `issuing_unit_id` | uuid |  |  | Đơn vị ban hành quyết định (admin.org_unit.id) |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `reimbursement_decision_reimbursement_id_fkey`: `(reimbursement_id)` → [`btnn.reimbursement`](#btnn-reimbursement) `(id)` ON DELETE CASCADE
- Khóa ngoại `reimbursement_decision_unit_id_fkey`: `(unit_id)` → [`btnn.reimbursement_unit`](#btnn-reimbursement-unit) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_reimbursement_decision_kind`: `(((kind) = ANY ((ARRAY['COUNCIL', 'REFUND', 'REDUCE_SUPPLEMENT', 'EXEMPT_SUPPLEMENT', 'SUSPEND_DOSSIER', 'SUSPEND_PARTIAL', 'SUSPEND_OFFICER', 'TERMINATE_DOSSIER']))))`
- Ràng buộc `ck_reimbursement_decision_status`: `(((status) = ANY ((ARRAY['REVIEW', 'RETURNED', 'ISSUED', 'CANCELLED']))))`
- Chỉ mục `ix_reimbursement_decision_dossier`: `(reimbursement_id, kind)`
- Chỉ mục `ix_reimbursement_decision_unit`: `(unit_id)`

<a id="btnn-reimbursement-decision-officer"></a>

##### `btnn.reimbursement_decision_officer`

Cán bộ thuộc một lượt trình quyết định, kèm ảnh chụp số tiền lúc trình (QĐ miễn/giảm bổ sung) để lịch sử không đổi theo các lần sau

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `decision_id` | uuid | x |  | Lượt trình quyết định (btnn.reimbursement_decision.id) |
| 3 | `officer_id` | uuid | x |  | Cán bộ chịu quyết định (btnn.reimbursement_officer.id) |
| 4 | `payable_amount` | numeric(18,0) |  |  | Tổng số tiền phải hoàn trả theo QĐ hoàn trả lúc trình |
| 5 | `paid_amount` | numeric(18,0) |  |  | Số tiền đã nộp lúc trình |
| 6 | `outstanding_amount` | numeric(18,0) |  |  | Số tiền còn phải hoàn trả lúc trình |
| 7 | `reduced_amount` | numeric(18,0) |  |  | Số tiền hoàn trả được giảm (QĐ giảm bổ sung) |
| 8 | `remaining_amount` | numeric(18,0) |  |  | Số tiền còn phải hoàn trả sau giảm |
| 9 | `exempted_amount` | numeric(18,0) |  |  | Số tiền hoàn trả được miễn (QĐ miễn bổ sung) |
| 10 | `reason` | text |  |  | Lý do giảm hoặc miễn của cán bộ |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_reimbursement_decision_officer`: `(decision_id, officer_id)`
- Khóa ngoại `reimbursement_decision_officer_decision_id_fkey`: `(decision_id)` → [`btnn.reimbursement_decision`](#btnn-reimbursement-decision) `(id)` ON DELETE CASCADE
- Khóa ngoại `reimbursement_decision_officer_officer_id_fkey`: `(officer_id)` → [`btnn.reimbursement_officer`](#btnn-reimbursement-officer) `(id)` ON DELETE CASCADE
- Chỉ mục `ix_reimbursement_decision_officer_officer`: `(officer_id)`

<a id="btnn-reimbursement-council-member"></a>

##### `btnn.reimbursement_council_member`

Thành viên Hội đồng xem xét trách nhiệm hoàn trả của một hồ sơ [BR-BTNN-HT-003]

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `reimbursement_id` | uuid | x |  | Hồ sơ hoàn trả chứa Hội đồng |
| 3 | `full_name` | varchar(255) | x |  | Họ và tên thành viên Hội đồng |
| 4 | `position` | varchar(255) |  |  | Chức vụ của thành viên |
| 5 | `agency_id` | uuid |  |  | admin.org_unit.id của đơn vị công tác |
| 6 | `agency_name` | varchar(255) |  |  | Tên đơn vị công tác, chụp lại lúc lưu; cho nhập tay vì thành viên có thể thuộc đơn vị ngoài hệ thống |
| 7 | `sort_order` | integer |  |  | Thứ tự hiển thị trong bảng |
| 8 | `decision_id` | uuid |  |  | Lượt trình QĐ thành lập Hội đồng chứa thành viên (btnn.reimbursement_decision.id, kind = COUNCIL); trình ký lại điền sẵn bảng lần trước |
| 9 | `council_title` | varchar(255) |  |  | Chức danh trong hội đồng (chữ tự do, SRS Popup Thành lập Hội đồng); "Chủ tịch Hội đồng" là người ký biên bản |
| 10 | `position_code` | varchar(100) |  |  | Mã chức vụ (DM_58) của thành viên, chọn theo loại cơ quan của đơn vị công tác |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `reimbursement_council_member_decision_id_fkey`: `(decision_id)` → [`btnn.reimbursement_decision`](#btnn-reimbursement-decision) `(id)` ON DELETE CASCADE
- Khóa ngoại `reimbursement_council_member_reimbursement_id_fkey`: `(reimbursement_id)` → [`btnn.reimbursement`](#btnn-reimbursement) `(id)` ON DELETE CASCADE
- Chỉ mục `ix_reimbursement_council_member`: `(reimbursement_id, sort_order)`
- Chỉ mục `ix_reimbursement_council_member_decision`: `(decision_id, sort_order)`

<a id="btnn-reimbursement-attachment"></a>

##### `btnn.reimbursement_attachment`

Văn bản liên quan và tệp đính kèm của hồ sơ hoàn trả, dùng chung cho mọi khối của module

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `reimbursement_id` | uuid | x |  | Hồ sơ hoàn trả chứa tệp |
| 3 | `scope` | varchar(50) | x |  | Khối chứa tệp: VB_LIEN_QUAN_TLHD, VB_LIEN_QUAN_HT, NOP_TIEN, DIEU_CHINH, TU_CHOI_TLHD, TU_CHOI_HT; theo SRS mới: TAI_LIEU_Y_KIEN (tài liệu đính kèm ý kiến Hội đồng), VB_KIEN_NGHI (văn bản kiến nghị), VB_KIEN_NGHI_DON_VI (bản mang theo của phần đơn vị, ref_id = phần đơn vị), TAI_LIEU_HOAN (văn bản của điều kiện hoãn, ref_id = cán bộ) |
| 4 | `ref_id` | uuid |  |  | Dòng con mà tệp thuộc về (giao dịch nộp tiền, đợt điều chỉnh); NULL với văn bản của hồ sơ |
| 5 | `doc_name` | varchar(255) |  |  | Tên văn bản |
| 6 | `doc_no` | varchar(50) |  |  | Số hiệu văn bản |
| 7 | `doc_date` | date |  |  | Ngày văn bản |
| 8 | `file_id` | uuid |  |  | Tệp đính kèm |
| 9 | `sort_order` | integer |  |  | Thứ tự hiển thị |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Khóa ngoại `reimbursement_attachment_reimbursement_id_fkey`: `(reimbursement_id)` → [`btnn.reimbursement`](#btnn-reimbursement) `(id)` ON DELETE CASCADE
- Chỉ mục `ix_reimbursement_attachment`: `(reimbursement_id, scope, sort_order)`
- Chỉ mục `ix_reimbursement_attachment_ref`: `(ref_id)`

#### 3.3.8. Quản lý chấm điểm công tác BTNN - `BTNN_CHAM_DIEM`

| Bảng | Mô tả |
|---|---|
| [`btnn.scoring_period`](#btnn-scoring-period) | Kỳ tự chấm điểm và đánh giá công tác BTNN của một Sở Tư pháp trong một năm |
| [`btnn.scoring_result`](#btnn-scoring-result) | Điểm của một tiêu chí trong một kỳ chấm điểm: cột tự chấm của STP và cột thẩm định của BTP |
| [`btnn.scoring_result_option`](#btnn-scoring-result-option) | Phương án chấm điểm CHỤP vào kỳ lúc khởi tạo: nội dung và điểm của từng phương án tại thời điểm mở kỳ |
| [`btnn.scoring_event`](#btnn-scoring-event) | Vụ việc / hoạt động phát sinh của một tiêu chí; điểm tiêu chí là trung bình các dòng này |
| [`btnn.scoring_attachment`](#btnn-scoring-attachment) | Tệp kiểm chứng của Sở Tư pháp và tệp thẩm định của Bộ Tư pháp gắn theo từng tiêu chí |
| [`btnn.scoring_initiative`](#btnn-scoring-initiative) | Sáng kiến / giải pháp công tác BTNN được công nhận, mỗi sáng kiến cộng 5 điểm thưởng |

<a id="btnn-scoring-period"></a>

##### `btnn.scoring_period`

Kỳ tự chấm điểm và đánh giá công tác BTNN của một Sở Tư pháp trong một năm

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `year` | integer | x |  | Năm đánh giá |
| 3 | `org_unit_id` | uuid | x |  | admin.org_unit.id của Sở Tư pháp |
| 4 | `org_unit_name` | varchar(255) | x |  | Tên Sở Tư pháp, chụp lại lúc khởi tạo để đổi tên đơn vị không làm đổi kỳ chấm điểm đã chốt |
| 5 | `status` | varchar(50) | x | 'CHUA_BAT_DAU' | Trạng thái kỳ chấm điểm [DM_32] |
| 6 | `grade` | varchar(50) | x | 'CHUA_XEP_LOAI' | Xếp loại kỳ chấm điểm [DM_33] |
| 7 | `due_date` | date | x |  | Hạn nộp bảng tự chấm |
| 8 | `group_v_funded` | boolean | x | false | Đơn vị có được cấp kinh phí khảo sát Nhóm V hay không; không thì Nhóm V không tính điểm |
| 9 | `self_score` | numeric(5,1) |  |  | Tổng điểm Sở Tư pháp tự chấm, thang 100 |
| 10 | `btp_score` | numeric(5,1) |  |  | Tổng điểm Bộ Tư pháp đánh giá, thang 100 |
| 11 | `bonus_score` | numeric(5,1) | x | 0 | Điểm thưởng sáng kiến, 5 điểm mỗi sáng kiến được công nhận [BR-BTNN-CD-004] |
| 12 | `penalty_score` | numeric(5,1) | x | 0 | Điểm trừ do nộp muộn so với hạn nộp [BR-BTNN-CD-004] |
| 13 | `declaration_confirmed` | boolean | x | false | Sở Tư pháp đã tích cam đoan thông tin số liệu trước khi gửi Bộ Tư pháp |
| 14 | `submitted_at` | timestamptz |  |  | Thời điểm gửi bảng tự chấm lên Bộ Tư pháp |
| 15 | `evaluation_started_at` | timestamptz |  |  | Thời điểm Bộ Tư pháp bắt đầu đánh giá |
| 16 | `completed_at` | timestamptz |  |  | Thời điểm hoàn thành đánh giá và xếp loại |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Chỉ mục `ix_scoring_period_unit`: `(org_unit_id)`
- Chỉ mục duy nhất `ux_scoring_period_year_unit`: `((CASE WHEN (NOT is_deleted) THEN year END), (CASE WHEN (NOT is_deleted) THEN org_unit_id END))`

<a id="btnn-scoring-result"></a>

##### `btnn.scoring_result`

Điểm của một tiêu chí trong một kỳ chấm điểm: cột tự chấm của STP và cột thẩm định của BTP

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `period_id` | uuid | x |  | Kỳ chấm điểm sở hữu dòng điểm |
| 3 | `criterion_id` | uuid | x |  | Tiêu chí được chấm |
| 4 | `criterion_code` | varchar(20) | x |  | Mã tiêu chí, CHỤP LẠI lúc mở kỳ để sửa bộ tiêu chí năm sau không làm đổi bảng điểm đã chấm |
| 5 | `criterion_name` | varchar(1000) | x |  | Tên tiêu chí, chụp lại lúc mở kỳ |
| 6 | `group_code` | varchar(20) | x |  | Nhóm tiêu chí [DM_34], chụp lại lúc mở kỳ |
| 7 | `max_score` | numeric(5,1) | x | 0 | Điểm tối đa của tiêu chí, chụp lại lúc mở kỳ |
| 8 | `sort_order` | integer | x | 0 | Thứ tự tiêu chí, chụp lại lúc mở kỳ |
| 9 | `no_activity` | boolean | x | false | Sở Tư pháp tích "Không phát sinh nghiệp vụ" cho tiêu chí này |
| 10 | `self_option_id` | uuid |  |  | Phương án Sở Tư pháp chọn |
| 11 | `self_score` | numeric(5,1) |  |  | Điểm Sở Tư pháp tự chấm |
| 12 | `self_note` | text |  |  | Diễn giải nội dung chi tiết / Lý do tự chấm |
| 13 | `btp_option_id` | uuid |  |  | Phương án Bộ Tư pháp chấm |
| 14 | `btp_score` | numeric(5,1) |  |  | Điểm Bộ Tư pháp đánh giá |
| 15 | `btp_note` | text |  |  | Ghi chú ý kiến của BTP, bắt buộc khi lệch điểm [BR-BTNN-CD-005] |
| 16 | `allow_no_activity` | boolean | x | false | Tiêu chí có ô tích "Không phát sinh nghiệp vụ", chụp lại lúc mở kỳ |
| 17 | `event_based` | boolean | x | false | Tiêu chí chấm theo từng vụ việc (điểm là trung bình các dòng sự kiện), chụp lại lúc mở kỳ |
| 18 | `guidance` | text |  |  | Cơ sở pháp lý và hướng dẫn chấm điểm của tiêu chí, chụp lại lúc mở kỳ |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `scoring_result_criterion_id_fkey`: `(criterion_id)` → [`btnn.scoring_criterion`](#btnn-scoring-criterion) `(id)`
- Khóa ngoại `scoring_result_period_id_fkey`: `(period_id)` → [`btnn.scoring_period`](#btnn-scoring-period) `(id)`
- Chỉ mục `ixf_scoring_result_criterion_id`: `(criterion_id)`
- Chỉ mục `ixf_scoring_result_period_id`: `(period_id)`
- Chỉ mục duy nhất `ux_scoring_result_period_criterion`: `((CASE WHEN (NOT is_deleted) THEN period_id END), (CASE WHEN (NOT is_deleted) THEN criterion_id END))`

<a id="btnn-scoring-result-option"></a>

##### `btnn.scoring_result_option`

Phương án chấm điểm CHỤP vào kỳ lúc khởi tạo: nội dung và điểm của từng phương án tại thời điểm mở kỳ

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `result_id` | uuid | x |  | Dòng điểm tiêu chí của kỳ sở hữu phương án chụp |
| 3 | `option_id` | uuid | x |  | Id phương án gốc (scoring_criterion_option.id); đây cũng là giá trị self_option_id / btp_option_id / scoring_event.option_id tham chiếu |
| 4 | `content` | text | x |  | Nội dung đánh giá của phương án, chụp lúc mở kỳ |
| 5 | `score` | numeric(5,1) | x | 0 | Điểm ứng với phương án, chụp lúc mở kỳ |
| 6 | `sort_order` | integer | x | 0 | Thứ tự hiển thị |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `scoring_result_option_result_id_fkey`: `(result_id)` → [`btnn.scoring_result`](#btnn-scoring-result) `(id)`
- Chỉ mục duy nhất `ux_scoring_result_option_result_option`: `(result_id, option_id)`

<a id="btnn-scoring-event"></a>

##### `btnn.scoring_event`

Vụ việc / hoạt động phát sinh của một tiêu chí; điểm tiêu chí là trung bình các dòng này

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `result_id` | uuid | x |  | Dòng điểm tiêu chí sở hữu sự kiện |
| 3 | `detail` | text |  |  | Chi tiết sự vụ / Số hiệu văn bản |
| 4 | `option_id` | uuid |  |  | Phương án chấm điểm chọn cho sự kiện |
| 5 | `score` | numeric(5,1) |  |  | Điểm của sự kiện, lấy theo phương án đã chọn |
| 6 | `sort_order` | integer | x | 0 | Thứ tự hiển thị |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `scoring_event_result_id_fkey`: `(result_id)` → [`btnn.scoring_result`](#btnn-scoring-result) `(id)`
- Chỉ mục `ix_scoring_event_result`: `(result_id, sort_order)`

<a id="btnn-scoring-attachment"></a>

##### `btnn.scoring_attachment`

Tệp kiểm chứng của Sở Tư pháp và tệp thẩm định của Bộ Tư pháp gắn theo từng tiêu chí

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `result_id` | uuid | x |  | Dòng điểm tiêu chí sở hữu tệp |
| 3 | `side` | varchar(10) | x |  | Phía đính kèm: STP hoặc BTP |
| 4 | `file_id` | uuid | x |  | admin.file_object.id của tệp |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `scoring_attachment_result_id_fkey`: `(result_id)` → [`btnn.scoring_result`](#btnn-scoring-result) `(id)`
- Ràng buộc `ck_scoring_attachment_side`: `(((side) = ANY (ARRAY['STP', 'BTP'])))`
- Chỉ mục `ix_scoring_attachment_result`: `(result_id, side)`

<a id="btnn-scoring-initiative"></a>

##### `btnn.scoring_initiative`

Sáng kiến / giải pháp công tác BTNN được công nhận, mỗi sáng kiến cộng 5 điểm thưởng

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `period_id` | uuid | x |  | Kỳ chấm điểm sở hữu sáng kiến |
| 3 | `name` | varchar(255) | x |  | Tên sáng kiến / giải pháp bồi thường nhà nước |
| 4 | `decision_no` | varchar(50) | x |  | Số quyết định công nhận |
| 5 | `decision_date` | date | x |  | Ngày công nhận |
| 6 | `file_id` | uuid |  |  | admin.file_object.id của quyết định đính kèm |
| 7 | `file_name` | varchar(255) |  |  | Tên tệp quyết định, chụp lại lúc lưu |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `scoring_initiative_period_id_fkey`: `(period_id)` → [`btnn.scoring_period`](#btnn-scoring-period) `(id)`
- Chỉ mục `ix_scoring_initiative_period`: `(period_id)`

#### 3.3.9. Bộ tiêu chí chấm điểm - `BTNN_BO_TIEU_CHI`

Menu nằm dưới Quản trị hệ thống.

| Bảng | Mô tả |
|---|---|
| [`btnn.scoring_criterion`](#btnn-scoring-criterion) | Tiêu chí đánh giá công tác BTNN theo Phụ lục I Quyết định 3062/QĐ-BTP, tách bản theo từng năm |
| [`btnn.scoring_criterion_option`](#btnn-scoring-criterion-option) | Phương án chấm điểm của một tiêu chí; mỗi phương án gắn với một mức điểm |

<a id="btnn-scoring-criterion"></a>

##### `btnn.scoring_criterion`

Tiêu chí đánh giá công tác BTNN theo Phụ lục I Quyết định 3062/QĐ-BTP, tách bản theo từng năm

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `year` | integer | x |  | Năm áp dụng bộ tiêu chí - mỗi năm một bản riêng, sửa năm nay không đụng bảng điểm năm trước |
| 3 | `group_code` | varchar(20) | x |  | Nhóm tiêu chí [DM_34] |
| 4 | `code` | varchar(20) | x |  | Mã tiêu chí theo Phụ lục I, ví dụ I.1, I.3a, IV.2c |
| 5 | `name` | varchar(1000) | x |  | Tên tiêu chí đánh giá |
| 6 | `max_score` | numeric(5,1) | x | 0 | Điểm tối đa của tiêu chí |
| 7 | `no_activity` | boolean | x | false | Tiêu chí có ô tích "Không phát sinh nghiệp vụ"; tích vào là tự chấm điểm tối đa |
| 8 | `event_based` | boolean | x | false | Tiêu chí chấm theo từng vụ việc phát sinh; điểm tiêu chí là trung bình các dòng sự kiện |
| 9 | `guidance` | text |  |  | Cơ sở pháp lý và hướng dẫn chấm điểm, hiện ở popup Hướng dẫn chấm điểm tiêu chí |
| 10 | `sort_order` | integer | x | 0 | Thứ tự hiển thị trong nhóm |
| 11 | `is_active` | boolean | x | true | Còn áp dụng hay không |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Chỉ mục `ix_scoring_criterion_year`: `(year, sort_order)`
- Chỉ mục duy nhất `ux_scoring_criterion_year_code`: `((CASE WHEN (NOT is_deleted) THEN year END), (CASE WHEN (NOT is_deleted) THEN code END))`

<a id="btnn-scoring-criterion-option"></a>

##### `btnn.scoring_criterion_option`

Phương án chấm điểm của một tiêu chí; mỗi phương án gắn với một mức điểm

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `criterion_id` | uuid | x |  | Tiêu chí sở hữu phương án |
| 3 | `content` | text | x |  | Nội dung đánh giá của phương án |
| 4 | `score` | numeric(5,1) | x | 0 | Điểm ứng với phương án |
| 5 | `sort_order` | integer | x | 0 | Thứ tự hiển thị |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `scoring_criterion_option_criterion_id_fkey`: `(criterion_id)` → [`btnn.scoring_criterion`](#btnn-scoring-criterion) `(id)`
- Chỉ mục `ix_scoring_option_criterion`: `(criterion_id, sort_order)`

#### 3.3.10. Xây dựng chiến lược, chính sách về công tác BTNN - `BTNN_CHIEN_LUOC`

Menu: Nghiệp vụ dùng cho Bộ Tư pháp.

| Bảng | Mô tả |
|---|---|
| [`btnn.strategy_policy`](#btnn-strategy-policy) | Chiến lược, chính sách, kế hoạch, đề án về công tác BTNN - §4.3.3.14 (UC461-462) |

<a id="btnn-strategy-policy"></a>

##### `btnn.strategy_policy`

Chiến lược, chính sách, kế hoạch, đề án về công tác BTNN - §4.3.3.14 (UC461-462)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `name` | varchar(255) | x |  | Tên chiến lược/chính sách |
| 3 | `doc_type` | varchar(30) | x |  | Loại văn bản: STRATEGY Chiến lược, POLICY Chính sách, PLAN Kế hoạch, PROJECT Đề án, PROGRAM Chương trình |
| 4 | `doc_no` | varchar(50) |  |  | Số văn bản, nhập khi đã ban hành chính thức |
| 5 | `period` | varchar(100) | x |  | Giai đoạn/thời kỳ áp dụng, ví dụ 2026-2030 |
| 6 | `lead_unit_id` | uuid | x |  | Cơ quan chủ trì xây dựng [DM_DON_VI] - admin.org_unit.id |
| 7 | `issued_date` | date |  |  | Ngày ban hành [BR-VAL-008] |
| 8 | `deploy_status` | varchar(30) | x |  | Trạng thái triển khai: DRAFTING Đang xây dựng, ISSUED Đã ban hành, DEPLOYING Đang triển khai, COMPLETED Đã hoàn thành |
| 9 | `summary` | varchar(2000) |  |  | Nội dung tóm tắt |
| 10 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ lập bản ghi |
| 11 | `created_by_account_id` | uuid |  |  | admin.account.id của cán bộ lập |
| 12 | `deleted_by_account_id` | uuid |  |  | Người xóa (tài khoản thực hiện xóa mềm, BR-DEL-001) |
| 13 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm (BR-DEL-001) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_strategy_policy_deploy_status`: `(((deploy_status) = ANY (ARRAY['DRAFTING', 'ISSUED', 'DEPLOYING', 'COMPLETED'])))`
- Ràng buộc `ck_strategy_policy_doc_type`: `(((doc_type) = ANY (ARRAY['STRATEGY', 'POLICY', 'PLAN', 'PROJECT', 'PROGRAM'])))`
- Chỉ mục `ix_strategy_policy_created`: `(created_at DESC)`

#### 3.3.11. Văn bản, biểu mẫu, sổ sách về công tác BTNN theo thẩm quyền - `BTNN_VAN_BAN_BIEU_MAU`

Menu: Nghiệp vụ dùng cho Bộ Tư pháp.

| Bảng | Mô tả |
|---|---|
| [`btnn.issued_document`](#btnn-issued-document) | Văn bản, biểu mẫu, sổ sách về công tác BTNN do Bộ Tư pháp ban hành theo thẩm quyền - §4.3.3.15 (UC463-464) |

<a id="btnn-issued-document"></a>

##### `btnn.issued_document`

Văn bản, biểu mẫu, sổ sách về công tác BTNN do Bộ Tư pháp ban hành theo thẩm quyền - §4.3.3.15 (UC463-464)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `name` | varchar(255) | x |  | Tên văn bản/biểu mẫu/sổ sách |
| 3 | `content_type` | varchar(20) | x |  | Loại nội dung: DOCUMENT Văn bản, FORM Biểu mẫu, LEDGER Sổ sách |
| 4 | `legal_doc_type` | varchar(50) |  |  | Loại văn bản QPPL [DM_21], chỉ khi Loại nội dung là Văn bản |
| 5 | `doc_no` | varchar(50) |  |  | Số hiệu chính thức |
| 6 | `issuing_unit_id` | uuid | x |  | Cơ quan ban hành [DM_DON_VI] - admin.org_unit.id |
| 7 | `issued_date` | date | x |  | Ngày ban hành [BR-VAL-008] |
| 8 | `scope` | varchar(1000) |  |  | Phạm vi áp dụng |
| 9 | `summary` | varchar(2000) |  |  | Nội dung tóm tắt |
| 10 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ lập bản ghi |
| 11 | `created_by_account_id` | uuid |  |  | admin.account.id của cán bộ lập |
| 12 | `issue_form` | varchar(30) | x | 'AUTHORITY' | Hình thức ban hành: AUTHORITY Ban hành theo thẩm quyền, SUBMITTED Trình cơ quan có thẩm quyền ban hành; biểu mẫu và sổ sách luôn là AUTHORITY |
| 13 | `submitted_date` | date |  |  | Ngày trình - chỉ có và bắt buộc khi issue_form là SUBMITTED, không lớn hơn ngày hiện tại [BR-VAL-008] |
| 14 | `deleted_by_account_id` | uuid |  |  | Người xóa (tài khoản thực hiện xóa mềm, BR-DEL-001) |
| 15 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm (BR-DEL-001) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_issued_doc_form`: `(((issue_form) = ANY ((ARRAY['AUTHORITY', 'SUBMITTED']))))`
- Ràng buộc `ck_issued_document_content_type`: `(((content_type) = ANY (ARRAY['DOCUMENT', 'FORM', 'LEDGER'])))`
- Ràng buộc `ck_issued_document_legal_type`: `((((content_type) = 'DOCUMENT') OR (legal_doc_type IS NULL)))`
- Chỉ mục `ix_issued_document_created`: `(created_at DESC)`

#### 3.3.12. Văn bản chỉ đạo, điều hành do Trung ương ban hành - `BTNN_VB_CHI_DAO_TW`

Menu: Văn bản liên quan đến công tác BTNN > Văn bản chỉ đạo, điều hành do Trung ương ban hành; dùng chung bảng với menu Địa phương (BTNN_VB_CHI_DAO_DP), phân biệt bằng cột scope_kind.

| Bảng | Mô tả |
|---|---|
| [`btnn.directive_document`](#btnn-directive-document) | Văn bản chỉ đạo, điều hành về công tác BTNN do Trung ương hoặc Địa phương ban hành - SRS 4.3.3.32; kho lưu trữ, lưu là có hiệu lực, không qua phê duyệt |

<a id="btnn-directive-document"></a>

##### `btnn.directive_document`

Văn bản chỉ đạo, điều hành về công tác BTNN do Trung ương hoặc Địa phương ban hành - SRS 4.3.3.32; kho lưu trữ, lưu là có hiệu lực, không qua phê duyệt

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `scope_kind` | varchar(10) | x |  | Khối ban hành: CENTRAL Trung ương (menu tw), LOCAL Địa phương (menu dp) |
| 3 | `doc_no` | varchar(50) | x |  | Số, ký hiệu văn bản |
| 4 | `doc_type` | varchar(30) | x |  | Loại văn bản: STRATEGY Chiến lược, POLICY Chính sách, PLAN Kế hoạch, DECISION Quyết định, DIRECTIVE Chỉ thị, GUIDANCE_LETTER Công văn chỉ đạo, CONCLUSION_NOTICE Thông báo kết luận, OTHER Khác (danh mục đề xuất, chờ khách hàng xác nhận) |
| 5 | `issuing_agency` | varchar(255) | x |  | Cơ quan ban hành (tên hiển thị); chọn Cơ quan khác thì là tên người dùng nhập |
| 6 | `issued_date` | date | x |  | Ngày ban hành, không lớn hơn ngày hiện tại |
| 7 | `effective_date` | date |  |  | Ngày có hiệu lực, không nhỏ hơn ngày ban hành |
| 8 | `signer` | varchar(100) |  |  | Người ký |
| 9 | `validity_status` | varchar(20) | x | 'IN_FORCE' | Tình trạng hiệu lực: IN_FORCE Còn hiệu lực, EXPIRED Hết hiệu lực |
| 10 | `summary` | varchar(2000) | x |  | Trích yếu |
| 11 | `note` | varchar(2000) |  |  | Ghi chú |
| 12 | `owner_unit_id` | uuid |  |  | Sở Tư pháp sở hữu bản ghi (admin.org_unit.id) - chỉ khối Địa phương; khối Trung ương luôn là Bộ Tư pháp nên để trống |
| 13 | `updated_by_account_id` | uuid |  |  | admin.account.id của cán bộ lưu gần nhất (Người cập nhật ở màn chi tiết) |
| 14 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ lập bản ghi |
| 15 | `created_by_account_id` | uuid |  |  | admin.account.id của cán bộ lập |
| 16 | `deleted_by_account_id` | uuid |  |  | Người xóa (tài khoản thực hiện xóa mềm, BR-DEL-001) |
| 17 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm (BR-DEL-001) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_directive_document_dates`: `(((effective_date IS NULL) OR (effective_date >= issued_date)))`
- Ràng buộc `ck_directive_document_doc_type`: `(((doc_type) = ANY ((ARRAY['STRATEGY', 'POLICY', 'PLAN', 'DECISION', 'DIRECTIVE', 'GUIDANCE_LETTER', 'CONCLUSION_NOTICE', 'OTHER']))))`
- Ràng buộc `ck_directive_document_local_unit`: `((((scope_kind) <> 'LOCAL') OR (owner_unit_id IS NOT NULL)))`
- Ràng buộc `ck_directive_document_scope_kind`: `(((scope_kind) = ANY ((ARRAY['CENTRAL', 'LOCAL']))))`
- Ràng buộc `ck_directive_document_validity`: `(((validity_status) = ANY ((ARRAY['IN_FORCE', 'EXPIRED', 'AMENDED']))))`
- Chỉ mục `ix_directive_document_list`: `(scope_kind, issued_date DESC)`
- Chỉ mục `ix_directive_document_owner`: `(owner_unit_id)` `WHERE (owner_unit_id IS NOT NULL)`

#### 3.3.13. Tập huấn, bồi dưỡng - `BTNN_TAP_HUAN`

Menu: Nghiệp vụ quản lý nhà nước về công tác BTNN > Tập huấn, bồi dưỡng.

| Bảng | Mô tả |
|---|---|
| [`btnn.training_plan`](#btnn-training-plan) | Kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm về công tác BTNN và kết quả thực hiện - SRS 4.3.3.33 (bản BTNN tách từ màn BPBĐ, dữ liệu RIÊNG khỏi bpbd.training_plan) |

<a id="btnn-training-plan"></a>

##### `btnn.training_plan`

Kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm về công tác BTNN và kết quả thực hiện - SRS 4.3.3.33 (bản BTNN tách từ màn BPBĐ, dữ liệu RIÊNG khỏi bpbd.training_plan)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `code` | varchar(30) | x |  | Mã kế hoạch KH-TH-[NĂM]-[STT 4 chữ số], hệ thống tự sinh |
| 3 | `name` | varchar(250) | x |  | Tên kế hoạch |
| 4 | `activity_kind` | varchar(20) | x |  | Phân loại hoạt động: TRAINING Tập huấn, CONFERENCE Hội nghị, WORKSHOP Hội thảo, ROUNDTABLE Tọa đàm |
| 5 | `lead_unit_id` | uuid | x |  | Đơn vị chủ trì [DM_DON_VI] - admin.org_unit.id |
| 6 | `coordinating_units` | varchar(500) |  |  | Đơn vị phối hợp, ngăn cách bằng dấu phẩy |
| 7 | `budget` | numeric(18,0) |  |  | Kinh phí dự kiến (VNĐ) |
| 8 | `format` | varchar(20) | x | 'IN_PERSON' | Hình thức tổ chức: IN_PERSON Trực tiếp, ONLINE Trực tuyến |
| 9 | `location` | varchar(500) |  |  | Địa điểm dự kiến - bắt buộc khi Trực tiếp, trống khi Trực tuyến |
| 10 | `expected_start` | date | x |  | Thời gian dự kiến tổ chức - từ ngày |
| 11 | `expected_end` | date | x |  | Thời gian dự kiến tổ chức - đến ngày |
| 12 | `content` | varchar(2000) |  |  | Nội dung kế hoạch chi tiết |
| 13 | `status` | varchar(30) | x | 'NOT_STARTED' | Trạng thái: NOT_STARTED Chưa thực hiện, RUNNING Đang thực hiện, DONE Hoàn thành (qua nút Hoàn thành khi đủ kết quả); POSTPONED_OR_CANCELLED chỉ còn ở dữ liệu cũ |
| 14 | `actual_start` | date |  |  | Thời gian thực tế tổ chức - từ ngày |
| 15 | `actual_end` | date |  |  | Thời gian thực tế tổ chức - đến ngày |
| 16 | `progress_note` | varchar(2000) |  |  | Nội dung tiến độ / Lý do điều chỉnh - bắt buộc khi Hoãn/Hủy |
| 17 | `attendees` | integer |  |  | Số lượng đại biểu tham dự thực tế - chỉ giữ khi Đã hoàn thành |
| 18 | `result_rating` | varchar(30) |  |  | Đánh giá kết quả: EXCELLENT Xuất sắc, SATISFACTORY Đạt yêu cầu, IMPROVE Cần rút kinh nghiệm - chỉ giữ khi Đã hoàn thành |
| 19 | `main_participants` | varchar(500) |  |  | Thành phần tham dự chính - chỉ giữ khi Đã hoàn thành |
| 20 | `result_report` | varchar(4000) |  |  | Báo cáo tổng kết kết quả - chỉ giữ khi Đã hoàn thành |
| 21 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ lập bản ghi (căn cứ phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp) |
| 22 | `created_by_account_id` | uuid |  |  | admin.account.id của cán bộ lập |
| 23 | `deleted_by_account_id` | uuid |  |  | Người xóa (tài khoản thực hiện xóa mềm, BR-DEL-001) |
| 24 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm (BR-DEL-001) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_training_plan_actual_dates`: `(((actual_start IS NULL) OR (actual_end IS NULL) OR (actual_end >= actual_start)))`
- Ràng buộc `ck_training_plan_dates`: `((expected_end >= expected_start))`
- Ràng buộc `ck_training_plan_format`: `(((format) = ANY ((ARRAY['IN_PERSON', 'ONLINE']))))`
- Ràng buộc `ck_training_plan_kind`: `(((activity_kind) = ANY ((ARRAY['TRAINING', 'CONFERENCE', 'WORKSHOP', 'ROUNDTABLE']))))`
- Ràng buộc `ck_training_plan_rating`: `(((result_rating IS NULL) OR ((result_rating) = ANY ((ARRAY['EXCELLENT', 'SATISFACTORY', 'IMPROVE'])))))`
- Ràng buộc `ck_training_plan_status`: `(((status) = ANY ((ARRAY['NOT_STARTED', 'RUNNING', 'DONE', 'POSTPONED_OR_CANCELLED']))))`
- Chỉ mục `ix_btnn_training_plan_start`: `(expected_start DESC)`
- Chỉ mục duy nhất `uq_btnn_training_plan_code`: `(code)`

#### 3.3.14. Hợp tác quốc tế - `BTNN_HOP_TAC_QT`

Menu: Nghiệp vụ dùng cho Bộ Tư pháp.

| Bảng | Mô tả |
|---|---|
| [`btnn.international_cooperation`](#btnn-international-cooperation) | Hoạt động hợp tác quốc tế trong công tác BTNN - §4.3.3.16 (UC465-466) |

<a id="btnn-international-cooperation"></a>

##### `btnn.international_cooperation`

Hoạt động hợp tác quốc tế trong công tác BTNN - §4.3.3.16 (UC465-466)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `name` | varchar(255) | x |  | Tên hoạt động hợp tác quốc tế |
| 3 | `partner_name` | varchar(255) | x |  | Đối tác/Tổ chức quốc tế |
| 4 | `country_code` | varchar(20) | x |  | Quốc gia đối tác [DM_09] |
| 5 | `cooperation_form` | varchar(30) | x |  | Hình thức: WORKSHOP Hội thảo/Tọa đàm, DELEGATION Trao đổi đoàn công tác, AGREEMENT Ký kết văn bản hợp tác, TECHNICAL_SUPPORT Hỗ trợ kỹ thuật, OTHER Khác |
| 6 | `host_unit_id` | uuid | x |  | Đơn vị chủ trì [DM_DON_VI] - admin.org_unit.id |
| 7 | `from_date` | date | x |  | Từ ngày thực hiện |
| 8 | `to_date` | date | x |  | Đến ngày thực hiện [BR-VAL-007] |
| 9 | `content` | varchar(2000) |  |  | Nội dung/Kết quả hợp tác |
| 10 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ lập bản ghi |
| 11 | `created_by_account_id` | uuid |  |  | admin.account.id của cán bộ lập |
| 12 | `cooperation_form_other` | varchar(255) |  |  | Hình thức hợp tác khác: bắt buộc khi cooperation_form là OTHER, trống với giá trị khác |
| 13 | `deleted_by_account_id` | uuid |  |  | Người xóa (tài khoản thực hiện xóa mềm, BR-DEL-001) |
| 14 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm (BR-DEL-001) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_international_cooperation_dates`: `((to_date >= from_date))`
- Ràng buộc `ck_international_cooperation_form`: `(((cooperation_form) = ANY (ARRAY['WORKSHOP', 'DELEGATION', 'AGREEMENT', 'TECHNICAL_SUPPORT', 'OTHER'])))`
- Chỉ mục `ix_international_cooperation_created`: `(created_at DESC)`

#### 3.3.15. Phối hợp thực hiện công tác BTNN - `BTNN_PHOI_HOP_TO_TUNG`

Menu: Nghiệp vụ dùng cho Bộ Tư pháp.

| Bảng | Mô tả |
|---|---|
| [`btnn.judicial_coordination`](#btnn-judicial-coordination) | Hoạt động phối hợp với TAND tối cao, VKSND tối cao trong lĩnh vực tố tụng - §4.3.3.17 (UC467-468) |

<a id="btnn-judicial-coordination"></a>

##### `btnn.judicial_coordination`

Hoạt động phối hợp với TAND tối cao, VKSND tối cao trong lĩnh vực tố tụng - §4.3.3.17 (UC467-468)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `name` | varchar(255) | x |  | Tên hoạt động phối hợp |
| 3 | `partner_unit_id` | uuid | x |  | Cơ quan phối hợp [DM_DON_VI] - admin.org_unit.id |
| 4 | `coordination_form` | varchar(30) | x |  | Hình thức: DOCUMENT_EXCHANGE Văn bản trao đổi, INTERAGENCY_MEETING Họp liên ngành, CONFERENCE Hội nghị/hội thảo, OTHER Khác |
| 5 | `performed_date` | date | x |  | Ngày thực hiện [BR-VAL-008] |
| 6 | `content` | varchar(2000) |  |  | Nội dung phối hợp |
| 7 | `result` | varchar(2000) |  |  | Kết quả phối hợp |
| 8 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ lập bản ghi |
| 9 | `created_by_account_id` | uuid |  |  | admin.account.id của cán bộ lập |
| 10 | `coordination_form_other` | varchar(255) |  |  | Hình thức phối hợp khác: bắt buộc khi coordination_form là OTHER, trống với giá trị khác |
| 11 | `deleted_by_account_id` | uuid |  |  | Người xóa (tài khoản thực hiện xóa mềm, BR-DEL-001) |
| 12 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm (BR-DEL-001) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_judicial_coordination_form`: `(((coordination_form) = ANY (ARRAY['DOCUMENT_EXCHANGE', 'INTERAGENCY_MEETING', 'CONFERENCE', 'OTHER'])))`
- Chỉ mục `ix_judicial_coordination_created`: `(created_at DESC)`

#### 3.3.16. Giải đáp vướng mắc trong việc áp dụng pháp luật về TNBTCNN - `BTNN_GIAI_DAP_VM`

Menu: Nghiệp vụ dùng cho Bộ Tư pháp.

| Bảng | Mô tả |
|---|---|
| [`btnn.legal_inquiry`](#btnn-legal-inquiry) | Giải đáp vướng mắc trong việc áp dụng pháp luật về trách nhiệm bồi thường của Nhà nước - §4.3.3.18 (UC469-470) |

<a id="btnn-legal-inquiry"></a>

##### `btnn.legal_inquiry`

Giải đáp vướng mắc trong việc áp dụng pháp luật về trách nhiệm bồi thường của Nhà nước - §4.3.3.18 (UC469-470)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `requester_type` | varchar(30) | x |  | Đối tượng đề nghị: COMPENSATION_AGENCY Cơ quan giải quyết bồi thường, OTHER Tổ chức/cá nhân khác |
| 3 | `requester_name` | varchar(255) | x |  | Tên đơn vị / cá nhân đề nghị |
| 4 | `received_date` | date | x |  | Ngày nhận đề nghị [BR-VAL-008] |
| 5 | `receipt_form` | varchar(20) | x |  | Hình thức nhận đề nghị: POST Qua bưu chính, DIRECT Trực tiếp, EMAIL Email, PORTAL Cổng tiếp nhận ý kiến của Bộ |
| 6 | `send_method` | varchar(20) | x |  | Phương thức gửi văn bản giải đáp: POST Gửi qua bưu chính, DIRECT Nhận trực tiếp tại trụ sở, EMAIL Gửi qua Email, PORTAL Gửi qua Cổng tiếp nhận ý kiến của Bộ, OFFICIAL_MAIL Gửi theo đường công văn qua bưu chính, BOTH Cả hai phương thức (Trực tuyến và Bưu chính) |
| 7 | `doc_no` | varchar(50) |  |  | Số văn bản giải đáp đã ban hành; cùng Ngày văn bản xác định bản ghi (trùng thì chặn lưu) |
| 8 | `doc_date` | date | x |  | Ngày văn bản giải đáp, không trước ngày nhận đề nghị [BR-VAL-007], không sau hôm nay [BR-VAL-008] |
| 9 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ lập bản ghi |
| 10 | `created_by_account_id` | uuid |  |  | admin.account.id của cán bộ lập |
| 11 | `requester_address` | varchar(255) |  |  | Địa chỉ chi tiết, căn cứ để gửi văn bản giải đáp theo đường công văn qua bưu chính; không bắt buộc |
| 12 | `deleted_by_account_id` | uuid |  |  | Người xóa (tài khoản thực hiện xóa mềm, BR-DEL-001) |
| 13 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm (BR-DEL-001) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_legal_inquiry_dates`: `((doc_date >= received_date))`
- Ràng buộc `ck_legal_inquiry_receipt_form`: `(((receipt_form) = ANY ((ARRAY['POST', 'DIRECT', 'EMAIL', 'PORTAL']))))`
- Ràng buộc `ck_legal_inquiry_requester_type`: `(((requester_type) = ANY (ARRAY['COMPENSATION_AGENCY', 'OTHER'])))`
- Ràng buộc `ck_legal_inquiry_send_method`: `(((send_method) = ANY ((ARRAY['POST', 'DIRECT', 'EMAIL', 'PORTAL', 'OFFICIAL_MAIL', 'BOTH']))))`
- Chỉ mục `ix_legal_inquiry_created`: `(created_at DESC)`

#### 3.3.17. Thông tin đầu mối thực hiện công tác BTNN - `BTNN_DAU_MOI`

Menu: Nghiệp vụ dùng cho Bộ Tư pháp.

| Bảng | Mô tả |
|---|---|
| [`btnn.focal_version`](#btnn-focal-version) | Phiên bản hồ sơ đầu mối thực hiện công tác BTNN của một Tỉnh/Thành phố (SRS 4.3.3.19, BR-DM-004): mỗi lần Sở Tư pháp lưu có thay đổi là một dòng, không sửa, không xóa; danh sách, chi tiết và kết xuất Excel lấy theo phiên bản mới nhất |
| [`btnn.focal_member`](#btnn-focal-member) | Một người trong danh sách đầu mối tại thời điểm của một phiên bản (btnn.focal_version): mỗi phiên bản giữ trọn danh sách, gồm cả người đã ngừng phụ trách |
| [`btnn.focal_version_change`](#btnn-focal-version-change) | Nội dung thay đổi của một phiên bản đầu mối (BR-DM-004), hệ thống tự sinh khi so với phiên bản trước: mỗi thay đổi một dòng |

<a id="btnn-focal-version"></a>

##### `btnn.focal_version`

Phiên bản hồ sơ đầu mối thực hiện công tác BTNN của một Tỉnh/Thành phố (SRS 4.3.3.19, BR-DM-004): mỗi lần Sở Tư pháp lưu có thay đổi là một dòng, không sửa, không xóa; danh sách, chi tiết và kết xuất Excel lấy theo phiên bản mới nhất

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `province_code` | varchar(100) | x |  | Tỉnh/Thành phố [DM_13] |
| 3 | `version_no` | integer | x |  | Lần cập nhật, tăng dần từ 1 theo từng Tỉnh/Thành phố |
| 4 | `saved_at` | timestamptz | x | now() | Thời điểm lưu phiên bản |
| 5 | `saved_by_account_id` | uuid |  |  | Người cập nhật (admin.account.id); trống với phiên bản chuyển từ dữ liệu cũ |
| 6 | `saved_by_name` | varchar(100) | x |  | Họ và tên người cập nhật tại thời điểm lưu |
| 7 | `note` | varchar(1000) |  |  | Nội dung thay đổi / ghi chú do người cập nhật nhập |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_focal_version_province`: `(province_code, version_no)`

<a id="btnn-focal-member"></a>

##### `btnn.focal_member`

Một người trong danh sách đầu mối tại thời điểm của một phiên bản (btnn.focal_version): mỗi phiên bản giữ trọn danh sách, gồm cả người đã ngừng phụ trách

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `version_id` | uuid | x |  | Phiên bản chứa dòng này (btnn.focal_version.id) |
| 3 | `member_key` | uuid | x |  | Định danh người xuyên các phiên bản, để so sánh phiên bản sau với phiên bản trước |
| 4 | `position` | varchar(30) | x |  | Vị trí: DEPARTMENT_LEADER Lãnh đạo Sở, DIVISION_LEADER Lãnh đạo Phòng, SPECIALIST Chuyên viên |
| 5 | `sort_order` | integer | x | 0 | Thứ tự trong cùng vị trí |
| 6 | `full_name` | varchar(100) | x |  | Họ và tên |
| 7 | `job_title` | varchar(100) | x |  | Chức vụ |
| 8 | `phone` | varchar(20) | x |  | Số điện thoại [BR-DM-003] |
| 9 | `email` | varchar(255) |  |  | Email [BR-VAL-002] |
| 10 | `start_date` | date | x |  | Ngày bắt đầu phụ trách |
| 11 | `member_status` | varchar(20) | x |  | Trạng thái: ACTIVE Đang phụ trách, STOPPED Ngừng phụ trách |
| 12 | `end_date` | date |  |  | Ngày ngừng phụ trách (chỉ có khi STOPPED) |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `focal_member_version_fkey`: `(version_id)` → [`btnn.focal_version`](#btnn-focal-version) `(id)`
- Ràng buộc `ck_foc_m_position`: `((("position") = ANY ((ARRAY['DEPARTMENT_LEADER', 'DIVISION_LEADER', 'SPECIALIST']))))`
- Ràng buộc `ck_foc_m_status`: `(((member_status) = ANY ((ARRAY['ACTIVE', 'STOPPED']))))`
- Chỉ mục `ix_focal_member_key`: `(member_key)`
- Chỉ mục `ix_focal_member_version`: `(version_id, "position", sort_order)`

<a id="btnn-focal-version-change"></a>

##### `btnn.focal_version_change`

Nội dung thay đổi của một phiên bản đầu mối (BR-DM-004), hệ thống tự sinh khi so với phiên bản trước: mỗi thay đổi một dòng

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `version_id` | uuid | x |  | Phiên bản (btnn.focal_version.id) |
| 3 | `seq_no` | integer | x |  | Thứ tự dòng trong phiên bản |
| 4 | `change_kind` | varchar(10) | x |  | Loại thay đổi (màu hiển thị): ADD thêm người hoặc phụ trách lại, EDIT thay đổi thông tin, STOP ngừng phụ trách |
| 5 | `content` | varchar(2000) | x |  | Nội dung một thay đổi, ví dụ "Thêm Chuyên viên: Nguyễn Văn A" |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_focal_change_seq`: `(version_id, seq_no)`
- Khóa ngoại `focal_change_version_fkey`: `(version_id)` → [`btnn.focal_version`](#btnn-focal-version) `(id)`
- Ràng buộc `ck_foc_c_kind`: `(((change_kind) = ANY ((ARRAY['ADD', 'EDIT', 'STOP']))))`

#### 3.3.18. Thông tin từ các CSDL có liên quan đến công tác BTNN - `BTNN_CSDL_LQ`

Menu: Nghiệp vụ dùng cho Bộ Tư pháp.

| Bảng | Mô tả |
|---|---|
| [`btnn.related_database_record`](#btnn-related-database-record) | Thông tin trích từ các CSDL có liên quan đến công tác BTNN - §4.3.3.20 (UC503/UCPS018) |

<a id="btnn-related-database-record"></a>

##### `btnn.related_database_record`

Thông tin trích từ các CSDL có liên quan đến công tác BTNN - §4.3.3.20 (UC503/UCPS018)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `source_type` | varchar(255) | x |  | Tên CSDL có liên quan - nhập tự do, tối đa 255 ký tự (trước 06/11/2026 là mã DM_56) |
| 3 | `reference_code` | varchar(100) |  |  | Tên/Mã bản ghi tham chiếu tại CSDL nguồn - không bắt buộc |
| 4 | `managing_unit_id` | uuid | x |  | Cơ quan quản lý CSDL nguồn [DM_DON_VI] - admin.org_unit.id |
| 5 | `extracted_date` | date | x |  | Ngày trích xuất/nhận thông tin [BR-VAL-008] |
| 6 | `related_case_code` | varchar(255) |  |  | Không còn dùng từ 06/11/2026 (mockup bỏ Vụ việc BTNN liên quan); giữ để không mất dữ liệu cũ |
| 7 | `content` | varchar(2000) |  |  | Nội dung thông tin liên quan đến BTNN |
| 8 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ lập bản ghi |
| 9 | `created_by_account_id` | uuid |  |  | admin.account.id của cán bộ lập |
| 10 | `source_other_name` | varchar(255) |  |  | Không còn dùng từ 06/11/2026 (đã gộp vào source_type); giữ để không mất dữ liệu cũ |
| 11 | `related_claim_id` | uuid |  |  | Không còn dùng từ 06/11/2026 (mockup bỏ Vụ việc BTNN liên quan); giữ để không mất dữ liệu cũ |
| 12 | `deleted_by_account_id` | uuid |  |  | Người xóa (tài khoản thực hiện xóa mềm, BR-DEL-001) |
| 13 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm (BR-DEL-001) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Chỉ mục `ix_related_database_record_created`: `(created_at DESC)`

#### 3.3.19. Hướng dẫn nghiệp vụ - `BTNN_HUONG_DAN`

Menu: Nghiệp vụ dùng chung BTP & STP.

| Bảng | Mô tả |
|---|---|
| [`btnn.guidance_case`](#btnn-guidance-case) | Hồ sơ hướng dẫn nghiệp vụ, giải đáp vướng mắc BTNN - §4.3.3.7 (Mục 1 Thông tư 08/2019/TT-BTP) |

<a id="btnn-guidance-case"></a>

##### `btnn.guidance_case`

Hồ sơ hướng dẫn nghiệp vụ, giải đáp vướng mắc BTNN - §4.3.3.7 (Mục 1 Thông tư 08/2019/TT-BTP)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `code` | varchar(50) | x |  | Mã hồ sơ do hệ thống sinh: HD-BTNN-<năm>-<số> |
| 3 | `status` | varchar(20) | x |  | Trạng thái: DRAFT Lưu nháp, PROCESSING Đang xử lý, COMPLETED Hoàn thành |
| 4 | `content_type` | varchar(20) | x |  | Loại nội dung: GUIDANCE Hướng dẫn nghiệp vụ, ANSWER Giải đáp vướng mắc, TRAINING Bồi dưỡng kỹ năng, nghiệp vụ, COMMUNICATION Truyền thông, tuyên truyền, phổ biến pháp luật |
| 5 | `requester_name` | varchar(255) |  |  | Cơ quan/cá nhân đề nghị - bắt buộc với GUIDANCE và ANSWER, không bắt buộc với TRAINING và COMMUNICATION |
| 6 | `requester_group` | varchar(30) |  |  | Không còn nhập từ 06/11/2026 (mockup bỏ Cấp/nhóm cơ quan đề nghị); giữ để không mất dữ liệu cũ |
| 7 | `work_field` | varchar(30) | x |  | Lĩnh vực nội dung [DM_67]; mã KHAC kèm work_field_other |
| 8 | `execution_form` | varchar(30) | x |  | Hình thức thực hiện: DOCUMENT Văn bản, DIRECT Trực tiếp, PORTAL Cổng TTĐT, EMAIL Hòm thư điện tử, INTERAGENCY_MEETING Họp liên ngành |
| 9 | `received_date` | date | x |  | Ngày tiếp nhận (nhãn Ngày thực hiện với TRAINING và COMMUNICATION) |
| 10 | `request_content` | varchar(4000) | x |  | Nội dung đề nghị |
| 11 | `requester_opinion` | varchar(4000) |  |  | Không còn nhập từ 06/11/2026; giữ để không mất dữ liệu cũ |
| 12 | `case_summary` | varchar(4000) |  |  | Không còn nhập từ 06/11/2026; giữ để không mất dữ liệu cũ |
| 13 | `coordinating_agencies` | varchar(2000) |  |  | Không còn nhập từ 06/11/2026 (thay bằng coordinating_unit_id); giữ để không mất dữ liệu cũ |
| 14 | `answer_content` | varchar(4000) |  |  | Nội dung hướng dẫn/giải đáp - bắt buộc khi Hoàn thành |
| 15 | `legal_basis` | varchar(4000) |  |  | Không còn nhập từ 06/11/2026; giữ để không mất dữ liệu cũ |
| 16 | `handler_account_id` | uuid |  |  | admin.account.id của cán bộ xử lý hiện hành |
| 17 | `completed_at` | timestamptz |  |  | Thời điểm Hoàn thành |
| 18 | `org_unit_id` | uuid |  |  | Đơn vị lập hồ sơ - Bộ hay Sở Tư pháp |
| 19 | `created_by_account_id` | uuid |  |  | admin.account.id của cán bộ lập |
| 20 | `participants` | varchar(1000) |  |  | Đối tượng tham gia - cơ quan, cán bộ, công chức hoặc nhóm người dân được bồi dưỡng/truyền thông; chỉ có và bắt buộc với TRAINING và COMMUNICATION |
| 21 | `participant_count` | integer |  |  | Số lượng người tham gia (số nguyên dương); chỉ có với TRAINING và COMMUNICATION, không bắt buộc |
| 22 | `work_field_other` | varchar(255) |  |  | Lĩnh vực khác: bắt buộc khi work_field là OTHER, trống với giá trị khác |
| 23 | `execution_form_other` | varchar(255) |  |  | Hình thức thực hiện khác: bắt buộc khi execution_form là OTHER, trống với giá trị khác |
| 24 | `coordinating_unit_id` | uuid |  |  | Cơ quan phối hợp - id đơn vị trên cây [DM_DON_VI] (admin.org_unit) |
| 25 | `deleted_by_account_id` | uuid |  |  | Người xóa (tài khoản thực hiện xóa mềm, BR-DEL-001) |
| 26 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm (BR-DEL-001) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_guidance_case_code`: `(code)`
- Ràng buộc `ck_guidance_case_count`: `((participant_count > 0))`
- Ràng buộc `ck_guidance_case_form`: `(((execution_form) = ANY ((ARRAY['DOCUMENT', 'DIRECT', 'PORTAL', 'EMAIL', 'INTERAGENCY_MEETING', 'OTHER']))))`
- Ràng buộc `ck_guidance_case_group`: `(((requester_group) = ANY (ARRAY['MINISTRY', 'PROVINCIAL_COMMITTEE', 'JUSTICE_DEPARTMENT', 'COMPENSATION_AGENCY', 'COURT', 'PROCURACY', 'OTHER_AGENCY', 'INDIVIDUAL'])))`
- Ràng buộc `ck_guidance_case_status`: `(((status) = ANY (ARRAY['DRAFT', 'PROCESSING', 'COMPLETED'])))`
- Ràng buộc `ck_guidance_case_type`: `(((content_type) = ANY ((ARRAY['GUIDANCE', 'ANSWER', 'TRAINING', 'COMMUNICATION']))))`
- Chỉ mục `ix_guidance_case_received`: `(received_date DESC)`

#### 3.3.20. Theo dõi, đôn đốc công tác BTNN - `BTNN_THEO_DOI`

Menu: Nghiệp vụ dùng chung BTP & STP.

| Bảng | Mô tả |
|---|---|
| [`btnn.supervision_case`](#btnn-supervision-case) | Hồ sơ theo dõi, đôn đốc công tác BTNN - §4.3.3.8 (Điều 8-15 Thông tư 08/2019/TT-BTP) |

<a id="btnn-supervision-case"></a>

##### `btnn.supervision_case`

Hồ sơ theo dõi, đôn đốc công tác BTNN - §4.3.3.8 (Điều 8-15 Thông tư 08/2019/TT-BTP)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `code` | varchar(50) | x |  | Mã hồ sơ do hệ thống sinh: TDDD-BTNN-<năm>-<số> |
| 3 | `status` | varchar(20) | x |  | Trạng thái: DRAFT Đang nhập (dữ liệu cũ), MONITORING Đang theo dõi, WAITING Chờ phản hồi, RESPONDED Đã có phản hồi, COMPLETED Hoàn thành |
| 4 | `work_group` | varchar(20) | x |  | Nhóm nghiệp vụ / tab: MONITOR Theo dõi công tác BTNN, REPORT_REQUEST Yêu cầu báo cáo, URGE Đôn đốc công tác BTNN |
| 5 | `related_agency` | varchar(255) | x |  | Tên Cơ quan được theo dõi / được yêu cầu báo cáo / được đôn đốc (chụp lúc lưu) |
| 6 | `work_content` | varchar(30) |  |  | Nội dung theo dõi [DM_62] (nhóm MONITOR) hoặc nội dung đôn đốc [DM_65] (nhóm URGE); nhóm REPORT_REQUEST để trống, dùng report_contents |
| 7 | `basis` | varchar(30) |  |  | Căn cứ theo dõi [DM_63] (nhóm MONITOR) hoặc căn cứ đôn đốc [DM_66] (nhóm URGE); nhóm REPORT_REQUEST để trống |
| 8 | `related_case_code` | varchar(50) |  |  | Mã vụ việc liên quan (tham khảo) |
| 9 | `content` | varchar(4000) | x |  | Nội dung cần theo dõi / nội dung chi tiết yêu cầu báo cáo / nhiệm vụ công tác BTNN phải thực hiện (đôn đốc) |
| 10 | `response_deadline` | date |  |  | Hạn báo cáo (REPORT_REQUEST) hoặc hạn phản hồi (URGE) - không nhỏ hơn doc_date |
| 11 | `handler_account_id` | uuid |  |  | admin.account.id của cán bộ xử lý (phụ trách) |
| 12 | `sent_at` | timestamptz |  |  | Thời điểm Gửi đôn đốc / Lưu theo dõi lần đầu |
| 13 | `completed_at` | timestamptz |  |  | Thời điểm Hoàn thành |
| 14 | `org_unit_id` | uuid |  |  | Đơn vị lập hồ sơ - Bộ hay Sở Tư pháp |
| 15 | `created_by_account_id` | uuid |  |  | admin.account.id của cán bộ lập |
| 16 | `urge_form` | varchar(30) |  |  | Hình thức đôn đốc (nhóm URGE): DIRECT Đôn đốc trực tiếp, REQUEST_AUTHORITY Đề nghị cơ quan có thẩm quyền đôn đốc |
| 17 | `coordination_form` | varchar(30) |  |  | Hình thức phối hợp (đề nghị đôn đốc): WRITTEN Đề nghị bằng văn bản, INTERAGENCY_MEETING Họp liên ngành |
| 18 | `related_agency_unit_id` | uuid |  |  | admin.org_unit.id của Cơ quan được theo dõi / được yêu cầu báo cáo / được đôn đốc; NULL ở hồ sơ cũ chỉ có tên |
| 19 | `requested_agency` | varchar(255) |  |  | Tên Cơ quan được đề nghị đôn đốc (chỉ khi Hình thức đôn đốc là đề nghị cơ quan có thẩm quyền) |
| 20 | `requested_agency_unit_id` | uuid |  |  | admin.org_unit.id của Cơ quan được đề nghị đôn đốc |
| 21 | `prior_request_id` | uuid |  |  | Hồ sơ đề nghị đôn đốc trước đó (btnn.supervision_case.id) - điểm d khoản 3 Điều 13; chỉ khi Đôn đốc trực tiếp của Bộ Tư pháp |
| 22 | `report_contents` | varchar(500) |  |  | Nội dung yêu cầu báo cáo [DM_64] (nhóm REPORT_REQUEST), nhiều mã ngăn cách bởi dấu chấm phẩy |
| 23 | `basis_doc_no` | varchar(50) |  |  | Số văn bản căn cứ (nhóm MONITOR) |
| 24 | `basis_doc_date` | date |  |  | Ngày văn bản căn cứ (nhóm MONITOR) |
| 25 | `doc_no` | varchar(50) |  |  | Số văn bản yêu cầu báo cáo / đôn đốc / đề nghị đôn đốc đã ban hành |
| 26 | `doc_date` | date |  |  | Ngày văn bản yêu cầu báo cáo / đôn đốc / đề nghị đôn đốc |
| 27 | `legal_basis` | varchar(500) |  |  | Căn cứ pháp luật nêu trong văn bản đôn đốc (khoản 1, khoản 3 Điều 15) |
| 28 | `related_claim_id` | uuid |  |  | btnn.claim.id khi chọn từ popup tìm vụ việc; related_case_code là mã vụ việc đã chọn |
| 29 | `monitoring_result` | varchar(4000) |  |  | Không còn nhập từ 06/11/2026 (mockup bỏ Kết quả theo dõi); giữ để không mất dữ liệu cũ |
| 30 | `deleted_by_account_id` | uuid |  |  | Người xóa (tài khoản thực hiện xóa mềm, BR-DEL-001) |
| 31 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm (BR-DEL-001) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_supervision_case_code`: `(code)`
- Ràng buộc `ck_supervision_case_coordination_form`: `(((coordination_form) = ANY ((ARRAY['WRITTEN', 'INTERAGENCY_MEETING']))))`
- Ràng buộc `ck_supervision_case_group`: `(((work_group) = ANY ((ARRAY['MONITOR', 'REPORT_REQUEST', 'URGE']))))`
- Ràng buộc `ck_supervision_case_status`: `(((status) = ANY ((ARRAY['DRAFT', 'MONITORING', 'WAITING', 'RESPONDED', 'COMPLETED']))))`
- Ràng buộc `ck_supervision_case_urge_form`: `(((urge_form) = ANY ((ARRAY['DIRECT', 'REQUEST_AUTHORITY']))))`
- Chỉ mục `ix_supervision_case_group`: `(work_group, created_at DESC)`

#### 3.3.21. Kiểm tra công tác BTNN - `BTNN_KIEM_TRA`

Menu: Nghiệp vụ dùng chung BTP & STP.

| Bảng | Mô tả |
|---|---|
| [`btnn.inspection`](#btnn-inspection) | Cuộc kiểm tra công tác BTNN - §4.3.3.9 (Điều 16-23 Thông tư 08/2019/TT-BTP) |
| [`btnn.inspection_member`](#btnn-inspection-member) | Thành viên đoàn kiểm tra - mỗi dòng gồm họ tên, chức vụ, cơ quan/đơn vị, nhiệm vụ (§4.3.3.9.4.2) |

<a id="btnn-inspection"></a>

##### `btnn.inspection`

Cuộc kiểm tra công tác BTNN - §4.3.3.9 (Điều 16-23 Thông tư 08/2019/TT-BTP)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `code` | varchar(50) | x |  | Mã cuộc kiểm tra do hệ thống sinh: KT-BTNN-<năm>-<số> |
| 3 | `status` | varchar(20) | x |  | Trạng thái: DRAFT Lưu nháp, INSPECTING Đang thực hiện kiểm tra, FOLLOW_UP Theo dõi xử lý sau kiểm tra, COMPLETED Hoàn thành |
| 4 | `inspection_type` | varchar(20) | x |  | Hình thức kiểm tra: PERIODIC Định kỳ, ADHOC Đột xuất |
| 5 | `basis` | varchar(2000) | x |  | Căn cứ kiểm tra - nhập tự do, tối đa 2000 ký tự (Điều 17 Thông tư 08/2019/TT-BTP) |
| 6 | `inspected_agency` | varchar(255) | x |  | Cơ quan được kiểm tra |
| 7 | `inspection_content` | varchar(4000) | x |  | Nội dung kiểm tra (nhập tự do, tối đa 4000 ký tự) |
| 8 | `scope` | varchar(2000) |  |  | Phạm vi kiểm tra dạng văn bản tự do của dữ liệu cũ; từ SRS 20/10 thay bằng scope_from_date, scope_to_date, scope_other |
| 9 | `from_date` | date | x |  | Thời gian kiểm tra dự kiến từ ngày (theo kế hoạch) |
| 10 | `to_date` | date | x |  | Thời gian kiểm tra dự kiến đến ngày (theo kế hoạch) [BR-VAL-007] |
| 11 | `location` | varchar(255) | x |  | Địa điểm kiểm tra dự kiến (theo kế hoạch) |
| 12 | `team_leader` | varchar(255) | x |  | Trưởng đoàn kiểm tra |
| 13 | `document_request` | varchar(4000) |  |  | Yêu cầu cung cấp tài liệu |
| 14 | `minutes` | varchar(4000) |  |  | Biên bản kiểm tra - bắt buộc khi Cập nhật kết quả |
| 15 | `conclusion` | varchar(4000) |  |  | Kết luận kiểm tra - bắt buộc khi Lưu kết luận |
| 16 | `recommendation` | varchar(4000) |  |  | Kiến nghị xử lý sau kiểm tra |
| 17 | `follow_up_result` | varchar(4000) |  |  | Kết quả xử lý sau kiểm tra - bắt buộc khi Hoàn thành |
| 18 | `handler_account_id` | uuid |  |  | admin.account.id của cán bộ xử lý |
| 19 | `completed_at` | timestamptz |  |  | Thời điểm Hoàn thành |
| 20 | `org_unit_id` | uuid |  |  | Đơn vị lập kế hoạch - Bộ hay Sở Tư pháp |
| 21 | `created_by_account_id` | uuid |  |  | admin.account.id của cán bộ lập |
| 22 | `actual_from_date` | date |  |  | Thời gian kiểm tra thực tế từ ngày (khối II Kết quả kiểm tra) - bắt buộc khi Cập nhật kết quả |
| 23 | `actual_to_date` | date |  |  | Thời gian kiểm tra thực tế đến ngày, không nhỏ hơn actual_from_date [BR-VAL-007] |
| 24 | `actual_location` | varchar(255) |  |  | Địa điểm kiểm tra thực tế - bắt buộc khi Cập nhật kết quả |
| 25 | `scope_from_date` | date |  |  | Phạm vi kiểm tra - thời kỳ hoạt động của cơ quan được kiểm tra, từ ngày (điểm c khoản 1 Điều 19) |
| 26 | `scope_to_date` | date |  |  | Phạm vi kiểm tra - thời kỳ đến ngày, không nhỏ hơn scope_from_date [BR-VAL-007] |
| 27 | `scope_other` | varchar(500) |  |  | Phạm vi kiểm tra khác: đối tượng, vụ việc cụ thể (không bắt buộc) |
| 28 | `inspected_unit_id` | uuid |  |  | Cơ quan được kiểm tra - id đơn vị trên cây [DM_DON_VI] (admin.org_unit) |
| 29 | `deleted_by_account_id` | uuid |  |  | Người xóa (tài khoản thực hiện xóa mềm, BR-DEL-001) |
| 30 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm (BR-DEL-001) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_inspection_code`: `(code)`
- Ràng buộc `ck_inspection_actual_dates`: `((actual_to_date >= actual_from_date))`
- Ràng buộc `ck_inspection_dates`: `((to_date >= from_date))`
- Ràng buộc `ck_inspection_scope_dates`: `((scope_to_date >= scope_from_date))`
- Ràng buộc `ck_inspection_status`: `(((status) = ANY (ARRAY['DRAFT', 'INSPECTING', 'FOLLOW_UP', 'COMPLETED'])))`
- Ràng buộc `ck_inspection_type`: `(((inspection_type) = ANY (ARRAY['PERIODIC', 'ADHOC'])))`
- Chỉ mục `ix_inspection_created`: `(created_at DESC)`

<a id="btnn-inspection-member"></a>

##### `btnn.inspection_member`

Thành viên đoàn kiểm tra - mỗi dòng gồm họ tên, chức vụ, cơ quan/đơn vị, nhiệm vụ (§4.3.3.9.4.2)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `inspection_id` | uuid | x |  | Cuộc kiểm tra |
| 3 | `full_name` | varchar(255) | x |  | Họ tên thành viên |
| 4 | `position` | varchar(255) |  |  | Chức vụ |
| 5 | `unit_name` | varchar(255) |  |  | Cơ quan/đơn vị |
| 6 | `assignment` | varchar(500) |  |  | Nhiệm vụ được phân công |
| 7 | `sort_order` | integer | x | 0 | Thứ tự trong đoàn |
| 8 | `role` | varchar(100) | x |  | Vai trò trong thành phần tham gia kiểm tra - nhập tự do, tối đa 100 ký tự; "Trưởng đoàn" (không phân biệt hoa thường) là giá trị đưa lên cột Trưởng đoàn kiểm tra |
| 9 | `unit_id` | uuid |  |  | Đơn vị của thành viên - id đơn vị trên cây [DM_DON_VI] (admin.org_unit) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `inspection_member_inspection_id_fkey`: `(inspection_id)` → [`btnn.inspection`](#btnn-inspection) `(id)` ON DELETE CASCADE
- Chỉ mục `ix_inspection_member_inspection`: `(inspection_id, sort_order)`

#### 3.3.22. Khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN - `BTNN_KNTC`

Menu: Nghiệp vụ dùng chung BTP & STP.

| Bảng | Mô tả |
|---|---|
| [`btnn.complaint_case`](#btnn-complaint-case) | Hồ sơ khiếu nại, tố cáo, phản ánh, kiến nghị, xử lý vi phạm trong công tác BTNN - §4.3.3.10 |

<a id="btnn-complaint-case"></a>

##### `btnn.complaint_case`

Hồ sơ khiếu nại, tố cáo, phản ánh, kiến nghị, xử lý vi phạm trong công tác BTNN - §4.3.3.10

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `code` | varchar(50) | x |  | Mã hồ sơ do hệ thống sinh: KNTC-BTNN-<năm>-<số> |
| 3 | `status` | varchar(20) | x |  | Trạng thái: DRAFT Lưu nháp, PROCESSING Đang xử lý, COMPLETED Hoàn thành |
| 4 | `complaint_type` | varchar(20) | x |  | Loại nội dung: COMPLAINT Khiếu nại, DENUNCIATION Tố cáo, FEEDBACK Phản ánh, PETITION Kiến nghị, VIOLATION Xử lý vi phạm |
| 5 | `received_date` | date | x |  | Ngày tiếp nhận |
| 6 | `sender_name` | varchar(255) | x |  | Người/cơ quan gửi |
| 7 | `contact_info` | varchar(255) |  |  | Thông tin liên hệ |
| 8 | `related_work` | varchar(30) | x |  | Nhóm nghiệp vụ liên quan: CLAIM_RESOLUTION GQ YCBT; FUNDING_PAYMENT Cấp KP và chi trả; REIMBURSEMENT Hoàn trả; DISCIPLINE Xử lý kỷ luật; STATE_MANAGEMENT QLNN; INSPECTION Kiểm tra công tác BTNN; SUPERVISION Đôn đốc công tác BTNN |
| 9 | `related_case_code` | varchar(50) |  |  | Mã vụ việc liên quan (vụ việc YCBT hoặc hồ sơ hoàn trả) |
| 10 | `reported_party` | varchar(255) |  |  | Cơ quan/cá nhân bị phản ánh |
| 11 | `content` | varchar(4000) | x |  | Nội dung tiếp nhận |
| 12 | `priority` | varchar(20) | x |  | Mức độ ưu tiên: NORMAL Bình thường, URGENT Khẩn, VERY_URGENT Rất khẩn |
| 13 | `handler_info` | varchar(255) |  |  | Đơn vị/cán bộ xử lý - bắt buộc khi Lưu và xử lý |
| 14 | `handling_deadline` | date |  |  | Hạn xử lý |
| 15 | `result` | varchar(4000) |  |  | Kết quả xác minh/xử lý - bắt buộc khi Hoàn thành |
| 16 | `remedy` | varchar(4000) |  |  | Biện pháp xử lý/khắc phục |
| 17 | `remedy_result` | varchar(4000) |  |  | Kết quả thực hiện biện pháp |
| 18 | `handler_account_id` | uuid |  |  | admin.account.id của cán bộ xử lý hiện hành |
| 19 | `completed_at` | timestamptz |  |  | Thời điểm Hoàn thành |
| 20 | `org_unit_id` | uuid |  |  | Đơn vị tiếp nhận - Bộ hay Sở Tư pháp |
| 21 | `created_by_account_id` | uuid |  |  | admin.account.id của cán bộ lập |
| 22 | `deleted_by_account_id` | uuid |  |  | Người xóa (tài khoản thực hiện xóa mềm, BR-DEL-001) |
| 23 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm (BR-DEL-001) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_complaint_case_code`: `(code)`
- Ràng buộc `ck_complaint_case_priority`: `(((priority) = ANY (ARRAY['NORMAL', 'URGENT', 'VERY_URGENT'])))`
- Ràng buộc `ck_complaint_case_status`: `(((status) = ANY (ARRAY['DRAFT', 'PROCESSING', 'COMPLETED'])))`
- Ràng buộc `ck_complaint_case_type`: `(((complaint_type) = ANY (ARRAY['COMPLAINT', 'DENUNCIATION', 'FEEDBACK', 'PETITION', 'VIOLATION'])))`
- Ràng buộc `ck_complaint_case_work`: `(((related_work) = ANY (ARRAY['CLAIM_RESOLUTION', 'FUNDING_PAYMENT', 'REIMBURSEMENT', 'DISCIPLINE', 'STATE_MANAGEMENT', 'INSPECTION', 'SUPERVISION'])))`
- Chỉ mục `ix_complaint_case_received`: `(received_date DESC)`

#### 3.3.23. Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường - `BTNN_HO_TRO_NBTH`

Menu: Nghiệp vụ dùng cho STP.

| Bảng | Mô tả |
|---|---|
| [`btnn.victim_support`](#btnn-victim-support) | Hỗ trợ người bị thiệt hại thực hiện thủ tục YCBT - §4.3.3.9 nhóm STP (UC479-480) |

<a id="btnn-victim-support"></a>

##### `btnn.victim_support`

Hỗ trợ người bị thiệt hại thực hiện thủ tục YCBT - §4.3.3.9 nhóm STP (UC479-480)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `supported_name` | varchar(100) | x |  | Họ và tên người được hỗ trợ |
| 3 | `phone` | varchar(20) |  |  | Số điện thoại liên hệ [BR-VAL-003] |
| 4 | `address` | varchar(1000) |  |  | Địa chỉ liên hệ |
| 5 | `id_doc_no` | varchar(20) |  |  | Số giấy tờ thân nhân |
| 6 | `support_form` | varchar(20) | x |  | Hình thức hỗ trợ: DIRECT Trực tiếp tại trụ sở, PHONE Qua điện thoại, DOCUMENT_EMAIL Qua văn bản/email, OTHER Khác |
| 7 | `support_date` | date |  |  | Ngày hỗ trợ; không bắt buộc, không lớn hơn ngày hiện tại [BR-VAL-008] |
| 8 | `request_content` | varchar(2000) |  |  | Nội dung yêu cầu hỗ trợ |
| 9 | `support_content` | varchar(2000) |  |  | Nội dung đã hướng dẫn/hỗ trợ |
| 10 | `related_claim_code` | varchar(50) |  |  | Mã vụ việc YCBT liên quan - chỉ ghi chú tham khảo, không kiểm tồn tại |
| 11 | `support_result` | varchar(20) | x |  | Trạng thái: SUPPORTING Đang thực hiện, STOPPED Dừng xử lý, COMPLETED Hoàn thành; hai giá trị sau là trạng thái kết thúc, chỉ xem |
| 12 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ lập bản ghi |
| 13 | `created_by_account_id` | uuid |  |  | admin.account.id của cán bộ lập - chỉ người này được sửa/xóa/gửi |
| 14 | `support_form_other` | varchar(255) |  |  | Hình thức hỗ trợ khác: bắt buộc khi support_form là OTHER, trống với giá trị khác |
| 15 | `stop_reason` | varchar(2000) |  |  | Lý do dừng xử lý: bắt buộc khi trạng thái là STOPPED, trống với giá trị khác |
| 16 | `province_code` | varchar(20) |  |  | Mã Tỉnh/Thành phố của người được hỗ trợ (Danh mục địa bàn); không bắt buộc |
| 17 | `ward_code` | varchar(20) |  |  | Mã Phường/Xã của người được hỗ trợ (Danh mục địa bàn); không bắt buộc |
| 18 | `deleted_by_account_id` | uuid |  |  | Người xóa (tài khoản thực hiện xóa mềm, BR-DEL-001) |
| 19 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm (BR-DEL-001) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_victim_support_form`: `(((support_form) = ANY (ARRAY['DIRECT', 'PHONE', 'DOCUMENT_EMAIL', 'OTHER'])))`
- Ràng buộc `ck_victim_support_result`: `(((support_result) = ANY ((ARRAY['SUPPORTING', 'STOPPED', 'COMPLETED']))))`
- Chỉ mục `ix_victim_support_created`: `(support_date DESC, created_at DESC)`

#### 3.3.24. Kiến nghị cơ quan có thẩm quyền xử lý vi phạm - `BTNN_KN_XU_LY_VP`

Menu: Nghiệp vụ dùng cho STP.

| Bảng | Mô tả |
|---|---|
| [`btnn.violation_recommendation`](#btnn-violation-recommendation) | Kiến nghị cơ quan có thẩm quyền xử lý vi phạm trong việc GQBT, thực hiện trách nhiệm hoàn trả - §4.3.3.10 nhóm STP (UC481-482) |

<a id="btnn-violation-recommendation"></a>

##### `btnn.violation_recommendation`

Kiến nghị cơ quan có thẩm quyền xử lý vi phạm trong việc GQBT, thực hiện trách nhiệm hoàn trả - §4.3.3.10 nhóm STP (UC481-482)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `status` | varchar(20) | x |  | Trạng thái: DRAFT Lưu nháp, SENT Đã gửi - Chờ phản hồi, RESPONDED Đã có phản hồi, IMPLEMENTED Đã thực hiện, NOT_IMPLEMENTED Không thực hiện |
| 3 | `related_ref` | varchar(255) |  |  | Vụ việc/Quyết định liên quan - mã vụ việc hoặc số quyết định cán bộ nhập |
| 4 | `related_claim_id` | uuid |  |  | btnn.claim.id khi chọn từ popup tìm vụ việc gốc |
| 5 | `receiver_unit_id` | uuid | x |  | Cơ quan nhận kiến nghị [DM_DON_VI] - admin.org_unit.id |
| 6 | `receiver_unit_name` | varchar(255) | x |  | Tên cơ quan nhận kiến nghị lúc lưu, để tìm theo từ khóa |
| 7 | `violation_content` | varchar(2000) |  |  | Nội dung vi phạm phát hiện |
| 8 | `legal_basis` | varchar(1000) |  |  | Căn cứ pháp lý kiến nghị |
| 9 | `recommendation_content` | varchar(2000) |  |  | Nội dung kiến nghị |
| 10 | `doc_no` | varchar(50) |  |  | Số văn bản kiến nghị - bắt buộc khi gửi |
| 11 | `doc_date` | date |  |  | Ngày lập văn bản - bắt buộc khi gửi [BR-VAL-008] |
| 12 | `signer_name` | varchar(100) |  |  | Người ký - bắt buộc khi gửi |
| 13 | `signer_position` | varchar(100) |  |  | Chức vụ người ký - bắt buộc khi gửi |
| 14 | `sent_date` | date |  |  | Ngày gửi - ngày hiện tại lúc bấm Gửi |
| 15 | `response_date` | date |  |  | Ngày phản hồi [BR-VAL-008] |
| 16 | `response_content` | varchar(2000) |  |  | Nội dung phản hồi của cơ quan nhận |
| 17 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ lập bản ghi |
| 18 | `created_by_account_id` | uuid |  |  | admin.account.id của cán bộ lập - chỉ người này được sửa/xóa/gửi |
| 19 | `basis_kind` | varchar(30) |  |  | Căn cứ phát sinh kiến nghị [DM_68] (khoản 1 Điều 47 Nghị định hướng dẫn) |
| 20 | `basis_date` | date |  |  | Ngày có căn cứ kiến nghị (ngày nhận yêu cầu, đề nghị hoặc ngày phát hiện vi phạm); hạn ban hành văn bản = ngày này + 02 ngày làm việc |
| 21 | `deleted_by_account_id` | uuid |  |  | Người xóa (tài khoản thực hiện xóa mềm, BR-DEL-001) |
| 22 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm (BR-DEL-001) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_violation_recommendation_status`: `(((status) = ANY (ARRAY['DRAFT', 'SENT', 'RESPONDED', 'IMPLEMENTED', 'NOT_IMPLEMENTED'])))`
- Chỉ mục `ix_violation_recommendation_created`: `(created_at DESC)`

#### 3.3.25. Kiến nghị người có thẩm quyền kháng nghị bản án - `BTNN_KN_KHANG_NGHI`

Menu: Nghiệp vụ dùng cho STP.

| Bảng | Mô tả |
|---|---|
| [`btnn.appeal_recommendation`](#btnn-appeal-recommendation) | Kiến nghị người có thẩm quyền kháng nghị bản án, quyết định của Tòa án có nội dung GQBT - §4.3.3.11 nhóm STP (UC483-484) |

<a id="btnn-appeal-recommendation"></a>

##### `btnn.appeal_recommendation`

Kiến nghị người có thẩm quyền kháng nghị bản án, quyết định của Tòa án có nội dung GQBT - §4.3.3.11 nhóm STP (UC483-484)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `status` | varchar(20) | x |  | Trạng thái: DRAFT Lưu nháp, SENT Đã gửi - Chờ phản hồi, RESPONDED Đã có phản hồi, IMPLEMENTED Đã thực hiện, NOT_IMPLEMENTED Không thực hiện |
| 3 | `judgment_no` | varchar(50) | x |  | Số Bản án/Quyết định bị kiến nghị |
| 4 | `court_unit_id` | uuid | x |  | Tòa án ban hành [DM_DON_VI] - admin.org_unit.id |
| 5 | `judgment_effective_date` | date | x |  | Ngày Bản án/Quyết định có hiệu lực [BR-VAL-008] |
| 6 | `disputed_content` | varchar(2000) |  |  | Nội dung GQBT bị kiến nghị kháng nghị |
| 7 | `related_ref` | varchar(255) |  |  | Mã vụ việc YCBT liên quan cán bộ nhập |
| 8 | `related_claim_id` | uuid |  |  | btnn.claim.id khi chọn từ popup tìm vụ việc gốc |
| 9 | `receiver_unit_id` | uuid | x |  | Người/cơ quan có thẩm quyền kháng nghị [DM_DON_VI] - admin.org_unit.id |
| 10 | `receiver_unit_name` | varchar(255) | x |  | Tên người/cơ quan có thẩm quyền kháng nghị lúc lưu, để tìm theo từ khóa |
| 11 | `legal_basis` | varchar(1000) |  |  | Căn cứ pháp lý kiến nghị |
| 12 | `recommendation_content` | varchar(2000) |  |  | Nội dung kiến nghị |
| 13 | `doc_no` | varchar(50) |  |  | Số văn bản kiến nghị - bắt buộc khi gửi |
| 14 | `doc_date` | date |  |  | Ngày lập văn bản - bắt buộc khi gửi [BR-VAL-008] |
| 15 | `signer_name` | varchar(100) |  |  | Người ký - bắt buộc khi gửi |
| 16 | `signer_position` | varchar(100) |  |  | Chức vụ người ký - bắt buộc khi gửi |
| 17 | `sent_date` | date |  |  | Ngày gửi - ngày hiện tại lúc bấm Gửi |
| 18 | `response_date` | date |  |  | Ngày phản hồi [BR-VAL-008] |
| 19 | `response_content` | varchar(2000) |  |  | Nội dung phản hồi của cơ quan nhận |
| 20 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ lập bản ghi |
| 21 | `created_by_account_id` | uuid |  |  | admin.account.id của cán bộ lập - chỉ người này được sửa/xóa/gửi |
| 22 | `basis_date` | date |  |  | Ngày có căn cứ kiến nghị; hạn ban hành văn bản = ngày này + 02 ngày làm việc (khoản 2 Điều 48 Nghị định hướng dẫn) |
| 23 | `deleted_by_account_id` | uuid |  |  | Người xóa (tài khoản thực hiện xóa mềm, BR-DEL-001) |
| 24 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm (BR-DEL-001) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_appeal_recommendation_status`: `(((status) = ANY (ARRAY['DRAFT', 'SENT', 'RESPONDED', 'IMPLEMENTED', 'NOT_IMPLEMENTED'])))`
- Chỉ mục `ix_appeal_recommendation_created`: `(created_at DESC)`

#### 3.3.26. Yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT - `BTNN_YC_HUY_QD`

Menu: Nghiệp vụ dùng cho STP.

| Bảng | Mô tả |
|---|---|
| [`btnn.decision_cancel_request`](#btnn-decision-cancel-request) | Yêu cầu Thủ trưởng cơ quan trực tiếp quản lý người thi hành công vụ gây thiệt hại hủy quyết định GQBT - §4.3.3.12 nhóm STP (UC485-486) |

<a id="btnn-decision-cancel-request"></a>

##### `btnn.decision_cancel_request`

Yêu cầu Thủ trưởng cơ quan trực tiếp quản lý người thi hành công vụ gây thiệt hại hủy quyết định GQBT - §4.3.3.12 nhóm STP (UC485-486)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `status` | varchar(20) | x |  | Trạng thái: DRAFT Lưu nháp, SENT Đã gửi - Chờ phản hồi, RESPONDED Đã có phản hồi, IMPLEMENTED Đã thực hiện, NOT_IMPLEMENTED Không thực hiện |
| 3 | `decision_no` | varchar(50) | x |  | Số Quyết định GQBT bị yêu cầu hủy |
| 4 | `decision_unit_id` | uuid | x |  | Cơ quan ban hành Quyết định [DM_DON_VI] - admin.org_unit.id |
| 5 | `decision_date` | date | x |  | Ngày ban hành Quyết định [BR-VAL-008] |
| 6 | `related_ref` | varchar(255) |  |  | Mã vụ việc YCBT liên quan cán bộ nhập |
| 7 | `related_claim_id` | uuid |  |  | btnn.claim.id khi chọn từ popup tìm vụ việc gốc |
| 8 | `illegal_basis` | varchar(2000) |  |  | Căn cứ cho rằng Quyết định trái pháp luật |
| 9 | `receiver_unit_id` | uuid | x |  | Thủ trưởng cơ quan quản lý người thi hành công vụ (nhận yêu cầu) [DM_DON_VI] - admin.org_unit.id |
| 10 | `receiver_unit_name` | varchar(255) | x |  | Tên cơ quan nhận yêu cầu lúc lưu, để tìm theo từ khóa |
| 11 | `legal_basis` | varchar(1000) |  |  | Căn cứ pháp lý yêu cầu |
| 12 | `recommendation_content` | varchar(2000) |  |  | Nội dung yêu cầu |
| 13 | `doc_no` | varchar(50) |  |  | Số văn bản yêu cầu - bắt buộc khi gửi |
| 14 | `doc_date` | date |  |  | Ngày lập văn bản - bắt buộc khi gửi [BR-VAL-008] |
| 15 | `signer_name` | varchar(100) |  |  | Người ký - bắt buộc khi gửi |
| 16 | `signer_position` | varchar(100) |  |  | Chức vụ người ký - bắt buộc khi gửi |
| 17 | `sent_date` | date |  |  | Ngày gửi - ngày hiện tại lúc bấm Gửi |
| 18 | `response_date` | date |  |  | Ngày phản hồi [BR-VAL-008] |
| 19 | `response_content` | varchar(2000) |  |  | Nội dung phản hồi của cơ quan nhận |
| 20 | `cancel_decision_id` | uuid |  |  | btnn.claim_decision.id của Quyết định hủy (QD_HUY, Đã ban hành) - bắt buộc khi kết quả là Đã thực hiện |
| 21 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ lập bản ghi |
| 22 | `created_by_account_id` | uuid |  |  | admin.account.id của cán bộ lập - chỉ người này được sửa/xóa/gửi |
| 23 | `deleted_by_account_id` | uuid |  |  | Người xóa (tài khoản thực hiện xóa mềm, BR-DEL-001) |
| 24 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm (BR-DEL-001) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_decision_cancel_request_status`: `(((status) = ANY (ARRAY['DRAFT', 'SENT', 'RESPONDED', 'IMPLEMENTED', 'NOT_IMPLEMENTED'])))`
- Chỉ mục `ix_decision_cancel_request_created`: `(created_at DESC)`

#### 3.3.27. Kiến nghị Thủ trưởng cơ quan xem xét lại quyết định hoàn trả - `BTNN_KN_XEM_XET_HT`

Menu: Nghiệp vụ dùng cho STP.

| Bảng | Mô tả |
|---|---|
| [`btnn.reimbursement_review`](#btnn-reimbursement-review) | Kiến nghị Thủ trưởng cơ quan xem xét lại quyết định hoàn trả, quyết định giảm mức hoàn trả - §4.3.3.13 nhóm STP (UC487-488) |

<a id="btnn-reimbursement-review"></a>

##### `btnn.reimbursement_review`

Kiến nghị Thủ trưởng cơ quan xem xét lại quyết định hoàn trả, quyết định giảm mức hoàn trả - §4.3.3.13 nhóm STP (UC487-488)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `status` | varchar(20) | x |  | Trạng thái: SENT Đã gửi - Chờ phản hồi, RESPONDED Đã có phản hồi, IMPLEMENTED Đã thực hiện, NOT_IMPLEMENTED Không thực hiện |
| 3 | `decision_kind` | varchar(20) | x |  | Loại quyết định hoàn trả bị kiến nghị [DM_69] |
| 4 | `decision_no` | varchar(50) | x |  | Số Quyết định bị kiến nghị |
| 5 | `decision_unit_id` | uuid | x |  | Cơ quan ban hành Quyết định [DM_DON_VI] - admin.org_unit.id |
| 6 | `decision_date` | date | x |  | Ngày ban hành Quyết định [BR-VAL-008] |
| 7 | `related_ref` | varchar(255) |  |  | Mã vụ việc hoàn trả hoặc số quyết định liên quan cán bộ nhập |
| 8 | `unsuitable_basis` | varchar(2000) |  |  | Căn cứ cho rằng Quyết định chưa phù hợp |
| 9 | `receiver_unit_id` | uuid | x |  | Thủ trưởng cơ quan quản lý người thi hành công vụ (nhận kiến nghị) [DM_DON_VI] - admin.org_unit.id |
| 10 | `receiver_unit_name` | varchar(255) | x |  | Tên cơ quan nhận kiến nghị lúc lưu, để tìm theo từ khóa |
| 11 | `legal_basis` | varchar(1000) |  |  | Căn cứ pháp lý kiến nghị |
| 12 | `recommendation_content` | varchar(2000) |  |  | Nội dung kiến nghị |
| 13 | `doc_no` | varchar(50) |  |  | Số văn bản kiến nghị - bắt buộc khi gửi |
| 14 | `doc_date` | date |  |  | Ngày lập văn bản - bắt buộc khi gửi [BR-VAL-008] |
| 15 | `signer_name` | varchar(100) |  |  | Người ký - bắt buộc khi gửi |
| 16 | `signer_position` | varchar(100) |  |  | Chức vụ người ký - bắt buộc khi gửi |
| 17 | `sent_date` | date |  |  | Ngày gửi - ngày hiện tại lúc bấm Gửi |
| 18 | `response_date` | date |  |  | Ngày phản hồi [BR-VAL-008] |
| 19 | `response_content` | varchar(2000) |  |  | Nội dung phản hồi của cơ quan nhận |
| 20 | `org_unit_id` | uuid |  |  | Đơn vị của cán bộ lập bản ghi |
| 21 | `created_by_account_id` | uuid |  |  | admin.account.id của cán bộ lập - chỉ người này được sửa/xóa/gửi |
| 22 | `related_reimbursement_id` | uuid |  |  | btnn.reimbursement.id khi chọn từ popup tra cứu hồ sơ hoàn trả - dựng liên kết hồ sơ hoàn trả |
| 23 | `received_date` | date |  |  | Ngày Thủ trưởng cơ quan nhận kiến nghị theo xác nhận gửi/nhận văn bản, không nhỏ hơn doc_date; hạn trả lời = ngày này (hoặc sent_date nếu trống) + 07 ngày làm việc |
| 24 | `deleted_by_account_id` | uuid |  |  | Người xóa (tài khoản thực hiện xóa mềm, BR-DEL-001) |
| 25 | `deleted_at` | timestamptz |  |  | Thời điểm xóa mềm (BR-DEL-001) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_reimbursement_review_status`: `(((status) = ANY (ARRAY['SENT', 'RESPONDED', 'IMPLEMENTED', 'NOT_IMPLEMENTED'])))`
- Chỉ mục `ix_reimbursement_review_created`: `(created_at DESC)`
- Chỉ mục duy nhất `ux_reimbursement_review_doc`: `((CASE WHEN (is_deleted = false) THEN lower(btrim((doc_no))) END), (CASE WHEN (is_deleted = false) THEN doc_date END))`

#### 3.3.28. Nghiệp vụ quản lý nhà nước BTNN - bảng dùng chung

Dùng chung cho các màn nghiệp vụ quản lý nhà nước ở trên, phân biệt hồ sơ chủ bằng cột owner_type.

| Bảng | Mô tả |
|---|---|
| [`btnn.management_attachment`](#btnn-management-attachment) | Tệp đính kèm của các nghiệp vụ quản lý nhà nước về công tác BTNN (§4.3.3.7 .. §4.3.3.20) |
| [`btnn.management_response`](#btnn-management-response) | Các lần phản hồi của cơ quan được theo dõi/đôn đốc/hướng dẫn/nhận kiến nghị (SRS 02/11/2026): mỗi lần cập nhật là một dòng, không ghi đè lần trước; khóa đa hình theo owner_type, không khóa ngoại; tệp đính kèm của lần phản hồi ở btnn.management_attachment (owner_type management_response, ô RESPONSE) |

<a id="btnn-management-attachment"></a>

##### `btnn.management_attachment`

Tệp đính kèm của các nghiệp vụ quản lý nhà nước về công tác BTNN (§4.3.3.7 .. §4.3.3.20)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `owner_type` | varchar(40) | x |  | Bảng sở hữu tệp, ví dụ strategy_policy, recommendation - khóa đa hình, không khóa ngoại |
| 3 | `owner_id` | uuid | x |  | Id bản ghi sở hữu tệp |
| 4 | `slot` | varchar(30) | x | 'MAIN' | Ô tệp trên màn: MAIN (tài liệu chính), RESPONSE (tài liệu phản hồi), PLAN, RESULT... |
| 5 | `doc_name` | varchar(255) |  |  | Tên tài liệu cán bộ nhập |
| 6 | `file_id` | uuid |  |  | admin.file_object.id của tệp |
| 7 | `sort_order` | integer | x | 0 | Thứ tự trong bảng tài liệu |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Chỉ mục `ix_management_attachment_owner`: `(owner_type, owner_id, slot, sort_order)`

<a id="btnn-management-response"></a>

##### `btnn.management_response`

Các lần phản hồi của cơ quan được theo dõi/đôn đốc/hướng dẫn/nhận kiến nghị (SRS 02/11/2026): mỗi lần cập nhật là một dòng, không ghi đè lần trước; khóa đa hình theo owner_type, không khóa ngoại; tệp đính kèm của lần phản hồi ở btnn.management_attachment (owner_type management_response, ô RESPONSE)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `owner_type` | varchar(40) | x |  | Bảng hồ sơ chủ: supervision_case, guidance_case, violation_recommendation, appeal_recommendation, decision_cancel_request, reimbursement_review |
| 3 | `owner_id` | uuid | x |  | Id hồ sơ chủ |
| 4 | `seq_no` | integer | x |  | Lần phản hồi (1, 2, ...), tăng dần theo thứ tự nhập trong cùng hồ sơ |
| 5 | `response_date` | date | x |  | Ngày nhận phản hồi / Ngày phản hồi |
| 6 | `doc_no` | varchar(50) |  |  | Số văn bản phản hồi; không bắt buộc |
| 7 | `result` | varchar(30) |  |  | Kết quả: hồ sơ đề nghị đôn đốc AGREED/DISAGREED; bốn màn kiến nghị/yêu cầu RESPONDED/IMPLEMENTED/NOT_IMPLEMENTED; màn khác để trống |
| 8 | `content` | varchar(4000) |  |  | Nội dung phản hồi, báo cáo (lý do không thống nhất với đề nghị đôn đốc không thống nhất) |
| 9 | `issued_doc_no` | varchar(50) |  |  | Số văn bản đôn đốc đã ban hành (đề nghị đôn đốc có kết quả Thống nhất) |
| 10 | `issued_doc_date` | date |  |  | Ngày văn bản đôn đốc đã ban hành |
| 11 | `cancel_decision_id` | uuid |  |  | Quyết định giải quyết bồi thường đã hủy liên kết (yêu cầu hủy quyết định, kết quả Đã thực hiện); btnn.claim_decision.id |
| 12 | `responder_account_id` | uuid |  |  | Cán bộ cập nhật lần phản hồi (admin.account.id) |
| 13 | `responded_at` | timestamptz | x | now() | Thời điểm cập nhật lần phản hồi |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_management_response_seq`: `(owner_type, owner_id, seq_no)`
- Chỉ mục `ix_management_response_owner`: `(owner_type, owner_id, seq_no)`

#### 3.3.29. Hỏi đáp nghiệp vụ - `BTNN_HOI_DAP_NGHIEP_VU`

Menu: Hỏi đáp. Câu hỏi Sở Tư pháp gửi Bộ Tư pháp; tệp ở btnn.management_attachment, lịch sử ở btnn.workflow_history (owner_type business_question).

| Bảng | Mô tả |
|---|---|
| [`btnn.business_question`](#btnn-business-question) | Câu hỏi nghiệp vụ công tác bồi thường nhà nước (SRS Hỏi đáp nghiệp vụ 4.3.3.31): Chuyên viên Sở Tư pháp soạn, Lãnh đạo Phòng và Lãnh đạo Sở duyệt, Lãnh đạo Cục và Lãnh đạo Phòng (Bộ) phân công, Chuyên viên Bộ Tư pháp trả lời; tệp ở btnn.management_attachment, lịch sử ở btnn.workflow_history (owner_type business_question) |

<a id="btnn-business-question"></a>

##### `btnn.business_question`

Câu hỏi nghiệp vụ công tác bồi thường nhà nước (SRS Hỏi đáp nghiệp vụ 4.3.3.31): Chuyên viên Sở Tư pháp soạn, Lãnh đạo Phòng và Lãnh đạo Sở duyệt, Lãnh đạo Cục và Lãnh đạo Phòng (Bộ) phân công, Chuyên viên Bộ Tư pháp trả lời; tệp ở btnn.management_attachment, lịch sử ở btnn.workflow_history (owner_type business_question)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `code` | varchar(20) | x |  | Mã câu hỏi HD-yyyy-xxx (yyyy năm tạo, xxx số thứ tự trong năm); hệ thống tự sinh khi lưu lần đầu |
| 3 | `title` | varchar(255) | x |  | Tiêu đề câu hỏi |
| 4 | `content` | varchar(4000) | x |  | Nội dung câu hỏi |
| 5 | `legal_basis` | varchar(500) |  |  | Căn cứ pháp lý liên quan; không bắt buộc |
| 6 | `status` | varchar(30) | x | 'DRAFT' | Trạng thái: DRAFT Nháp, PENDING_DIVISION_HEAD Chờ Lãnh đạo Phòng duyệt (dữ liệu cũ), PENDING_DEPARTMENT_HEAD Chờ Lãnh đạo Sở duyệt (dữ liệu cũ), IN_APPROVAL Đang trình duyệt theo luồng ký cấu hình, RETURNED Bị trả lại, PENDING_BUREAU_ASSIGN Chờ Lãnh đạo Cục phân công, PENDING_DIVISION_ASSIGN Chờ Lãnh đạo Phòng phân công, ANSWERING Đang trả lời, ANSWERED Đã trả lời |
| 7 | `asking_unit_id` | uuid | x |  | Đơn vị hỏi: Sở Tư pháp của người soạn (admin.org_unit.id) |
| 8 | `creator_account_id` | uuid | x |  | Chuyên viên Sở Tư pháp soạn câu hỏi (admin.account.id) |
| 9 | `sent_date` | date |  |  | Ngày Lãnh đạo Sở duyệt, gửi Bộ Tư pháp; trống khi chưa gửi |
| 10 | `return_reason` | varchar(2000) |  |  | Lý do trả lại của lần trả gần nhất; xóa khi trình lại |
| 11 | `leader_account_id` | uuid |  |  | Lãnh đạo Phòng (Bộ) được Lãnh đạo Cục phân công (admin.account.id) |
| 12 | `officer_account_id` | uuid |  |  | Chuyên viên Bộ Tư pháp được Lãnh đạo Phòng phân công trả lời (admin.account.id) |
| 13 | `answer_content` | varchar(4000) |  |  | Nội dung câu trả lời của Bộ Tư pháp |
| 14 | `answered_by_account_id` | uuid |  |  | Chuyên viên gửi trả lời (admin.account.id) |
| 15 | `answered_at` | timestamptz |  |  | Thời điểm gửi trả lời |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_bq_status`: `(((status) = ANY ((ARRAY['DRAFT', 'PENDING_DIVISION_HEAD', 'PENDING_DEPARTMENT_HEAD', 'IN_APPROVAL', 'RETURNED', 'PENDING_BUREAU_ASSIGN', 'PENDING_DIVISION_ASSIGN', 'ANSWERING', 'ANSWERED']))))`
- Chỉ mục `ix_business_question_creator`: `(creator_account_id)`
- Chỉ mục `ix_business_question_leader`: `(leader_account_id)` `WHERE (leader_account_id IS NOT NULL)`
- Chỉ mục `ix_business_question_officer`: `(officer_account_id)` `WHERE (officer_account_id IS NOT NULL)`
- Chỉ mục `ix_business_question_status`: `(status, created_at DESC)`
- Chỉ mục `ix_business_question_unit_status`: `(asking_unit_id, status, created_at DESC)`
- Chỉ mục duy nhất `uq_business_question_code`: `(code)` `WHERE (NOT is_deleted)`

#### 3.3.30. Quản lý kỳ báo cáo, nhập liệu biểu mẫu Thông tư 08/2019/TT-BTP - `BTNN_KY_BAO_CAO_TT08`

Menu: Báo cáo quản lý BTNN.

| Bảng | Mô tả |
|---|---|
| [`btnn.tt08_period`](#btnn-tt08-period) | Kỳ báo cáo Thông tư 08/2019/TT-BTP của một đơn vị - §4.3.3.26 |
| [`btnn.tt08_m01_row`](#btnn-tt08-m01-row) | Một vụ việc của Mẫu 01 - Danh mục vụ việc giải quyết yêu cầu bồi thường |
| [`btnn.tt08_m05_row`](#btnn-tt08-m05-row) | Một vụ việc của Mẫu 05 - Sổ thụ lý hồ sơ yêu cầu bồi thường (TT08) |
| [`btnn.tt08_indicator`](#btnn-tt08-indicator) | Giá trị chỉ tiêu GỐC của Mẫu 03/04 theo lĩnh vực - chỉ tiêu công thức tính lúc đọc |
| [`btnn.tt08_member_exclusion`](#btnn-tt08-member-exclusion) | Đơn vị thành viên bị loại khỏi kỳ tổng hợp TT08 [BR-BTNN-BC-012] |

<a id="btnn-tt08-period"></a>

##### `btnn.tt08_period`

Kỳ báo cáo Thông tư 08/2019/TT-BTP của một đơn vị - §4.3.3.26

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `report_year` | integer | x |  | Năm báo cáo - không sửa sau khi tạo kỳ |
| 3 | `period_type` | varchar(20) | x |  | Loại kỳ báo cáo [DM_44]: NAM_10_THANG năm số liệu thực tế 01/01-31/10, NAM_CHINH_THUC năm chính thức 01/01-31/12, TAM_TINH tạm tính |
| 4 | `unit_id` | uuid | x |  | Đơn vị báo cáo [DM_DON_VI] - admin.org_unit.id |
| 5 | `unit_name` | varchar(255) | x |  | Tên đơn vị báo cáo lúc tạo kỳ, để tìm theo tên |
| 6 | `data_scope` | varchar(20) | x |  | Phạm vi số liệu: OWN Riêng đơn vị được chọn, AGGREGATE Tổng hợp đơn vị trực thuộc |
| 7 | `entry_unit_id` | uuid |  |  | Đơn vị nhập liệu - khác đơn vị báo cáo là kỳ nhập thay |
| 8 | `entry_unit_name` | varchar(255) |  |  | Tên đơn vị nhập liệu lúc tạo kỳ |
| 9 | `form_set` | varchar(20) | x |  | Loại báo cáo: TT08_ALL bộ Mẫu 01/03/04/05, hoặc riêng M01, M03, M04, M05 |
| 10 | `data_source` | varchar(20) | x |  | Nguồn dữ liệu [BR-BTNN-BC-005]: SYSTEM tự động tổng hợp từ hệ thống, MANUAL nhập liệu thủ công |
| 11 | `from_date` | date | x |  | Từ ngày của kỳ |
| 12 | `to_date` | date | x |  | Đến ngày của kỳ [BR-VAL-007] |
| 13 | `status` | varchar(30) | x |  | Trạng thái kỳ [DM_45]: DANG_NHAP_LIEU, DA_GUI_CHO_DUYET, YEU_CAU_CHINH_LY, DA_GUI_LAI, DA_DUYET, KY_TONG_HOP, DA_TONG_HOP, HOAN_THANH |
| 14 | `submit_count` | integer | x | 0 | Số lần đã gửi - lần 2 trở đi là Đã gửi lại |
| 15 | `last_sent_at` | timestamptz |  |  | Thời điểm gửi gần nhất |
| 16 | `last_sent_by_name` | varchar(255) |  |  | Họ tên người gửi gần nhất |
| 17 | `approved_at` | timestamptz |  |  | Thời điểm cấp trên duyệt [BR-BTNN-BC-004] |
| 18 | `approved_by_name` | varchar(255) |  |  | Họ tên người duyệt |
| 19 | `revision_reason` | varchar(1000) |  |  | Lý do yêu cầu chỉnh lý gần nhất [BR-BTNN-BC-003] |
| 20 | `revision_by_name` | varchar(255) |  |  | Họ tên người yêu cầu chỉnh lý |
| 21 | `revision_unit_name` | varchar(255) |  |  | Cơ quan cấp trên yêu cầu chỉnh lý |
| 22 | `revision_at` | timestamptz |  |  | Thời điểm yêu cầu chỉnh lý |
| 23 | `m03_note` | varchar(2000) |  |  | Ghi chú nội bộ hệ thống của Mẫu 03 - không in khi kết xuất |
| 24 | `m04_note` | varchar(2000) |  |  | Ghi chú giải trình của Mẫu 04 |
| 25 | `synced_at` | timestamptz |  |  | Thời điểm Đồng bộ từ hệ thống gần nhất |
| 26 | `version_no` | integer | x | 1 | Số phiên bản [BR-BTNN-BC-007] |
| 27 | `auto_generated` | boolean | x | false | Kỳ do hệ thống tự sinh [BR-BTNN-BC-008] - không xóa được |
| 28 | `created_by_account_id` | uuid |  |  | admin.account.id của cán bộ tạo kỳ |
| 29 | `last_reminded_at` | timestamptz |  |  | Thời điểm cấp trên đôn đốc/nhắc nộp gần nhất |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_tt08_period_dates`: `((to_date >= from_date))`
- Ràng buộc `ck_tt08_period_form_set`: `(((form_set) = ANY (ARRAY['TT08_ALL', 'M01', 'M03', 'M04', 'M05'])))`
- Ràng buộc `ck_tt08_period_scope`: `(((data_scope) = ANY (ARRAY['OWN', 'AGGREGATE'])))`
- Ràng buộc `ck_tt08_period_source`: `(((data_source) = ANY (ARRAY['SYSTEM', 'MANUAL'])))`
- Ràng buộc `ck_tt08_period_status`: `(((status) = ANY (ARRAY['DANG_NHAP_LIEU', 'DA_GUI_CHO_DUYET', 'YEU_CAU_CHINH_LY', 'DA_GUI_LAI', 'DA_DUYET', 'KY_TONG_HOP', 'DA_TONG_HOP', 'HOAN_THANH'])))`
- Ràng buộc `ck_tt08_period_type`: `(((period_type) = ANY (ARRAY['NAM_10_THANG', 'NAM_CHINH_THUC', 'TAM_TINH'])))`
- Chỉ mục `ix_tt08_period_created`: `(created_at DESC)`
- Chỉ mục duy nhất `uq_tt08_period_official`: `((CASE WHEN ((is_deleted = false) AND ((period_type) <> 'TAM_TINH')) THEN unit_id END), (CASE WHEN ((is_deleted = false) AND ((period_type) <> 'TAM_TINH')) THEN report_year END), (CASE WHEN ((is_deleted = false) AND ((period_type) <> 'TAM_TINH')) THEN period_type END), (CASE WHEN ((is_deleted = false) AND ((period_type) <> 'TAM_TINH')) THEN data_scope END), (CASE WHEN ((is_deleted = false) AND ((period_type) <> 'TAM_TINH')) THEN version_no END))`

<a id="btnn-tt08-m01-row"></a>

##### `btnn.tt08_m01_row`

Một vụ việc của Mẫu 01 - Danh mục vụ việc giải quyết yêu cầu bồi thường

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `period_id` | uuid | x |  | Kỳ báo cáo chứa dòng |
| 3 | `damage_field` | varchar(50) | x |  | Lĩnh vực phát sinh thiệt hại [DM_22] - nhóm dòng I..VI |
| 4 | `origin` | varchar(10) | x |  | Nguồn gốc dòng: SYSTEM đồng bộ từ hồ sơ, MANUAL nhập tay |
| 5 | `claim_id` | uuid |  |  | btnn.claim.id của dòng hệ thống |
| 6 | `claim_code` | varchar(50) |  |  | Mã vụ việc - dòng nhập tay mang mã tạm |
| 7 | `requester_name` | varchar(100) |  |  | Cột (1) Họ và tên người yêu cầu bồi thường |
| 8 | `requester_address` | varchar(500) |  |  | Cột (2) Địa chỉ người yêu cầu bồi thường |
| 9 | `agency_name` | varchar(255) |  |  | Cột (3) Cơ quan giải quyết bồi thường |
| 10 | `applied_law` | varchar(50) |  |  | Cột (4) Pháp luật áp dụng để giải quyết bồi thường [APPLICABLE_LAW] |
| 11 | `resolution_status` | varchar(1000) |  |  | Cột (5) Tình hình giải quyết bồi thường |
| 12 | `payment_info` | varchar(500) |  |  | Cột (6) Chi trả tiền bồi thường |
| 13 | `difficulty` | varchar(1000) |  |  | Cột (7) Khó khăn, vướng mắc |
| 14 | `note` | varchar(500) |  |  | Cột (8) Ghi chú |
| 15 | `system_resolution` | varchar(1000) |  |  | Bản gốc Cột (5) do hệ thống sinh - để Khôi phục nguyên bản |
| 16 | `system_payment` | varchar(500) |  |  | Bản gốc Cột (6) do hệ thống sinh |
| 17 | `system_difficulty` | varchar(1000) |  |  | Bản gốc Cột (7) do hệ thống sinh |
| 18 | `is_edited` | boolean | x | false | Dòng hệ thống đã hiệu chỉnh Cột (5)-(8) [BR-BTNN-BC-011] |
| 19 | `sort_order` | integer | x | 0 | Thứ tự trong nhóm lĩnh vực |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `tt08_m01_row_period_id_fkey`: `(period_id)` → [`btnn.tt08_period`](#btnn-tt08-period) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_tt08_m01_origin`: `(((origin) = ANY (ARRAY['SYSTEM', 'MANUAL'])))`
- Chỉ mục `ix_tt08_m01_row_period`: `(period_id, damage_field, sort_order)`

<a id="btnn-tt08-m05-row"></a>

##### `btnn.tt08_m05_row`

Một vụ việc của Mẫu 05 - Sổ thụ lý hồ sơ yêu cầu bồi thường (TT08)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `period_id` | uuid | x |  | Kỳ báo cáo chứa dòng |
| 3 | `damage_field` | varchar(50) | x |  | Lĩnh vực phát sinh thiệt hại [DM_22] - nhóm dòng I..VI |
| 4 | `origin` | varchar(10) | x |  | Nguồn gốc dòng: SYSTEM đồng bộ từ hồ sơ, MANUAL nhập tay |
| 5 | `claim_id` | uuid |  |  | btnn.claim.id của dòng hệ thống |
| 6 | `claim_code` | varchar(50) |  |  | Mã vụ việc - bắt buộc trước khi gửi |
| 7 | `case_name` | varchar(500) |  |  | Tên vụ việc - bắt buộc trước khi gửi |
| 8 | `accepted_date` | date |  |  | Ngày thụ lý - bắt buộc trước khi gửi |
| 9 | `requester_info` | varchar(1000) |  |  | Họ tên, địa chỉ người yêu cầu bồi thường |
| 10 | `basis_document` | varchar(1000) |  |  | Văn bản làm căn cứ yêu cầu bồi thường |
| 11 | `assignment` | varchar(1000) |  |  | Cử người giải quyết bồi thường |
| 12 | `advance_payment` | varchar(1000) |  |  | Tạm ứng kinh phí bồi thường |
| 13 | `verification` | varchar(1000) |  |  | Xác minh thiệt hại |
| 14 | `negotiation` | varchar(1000) |  |  | Thương lượng việc bồi thường |
| 15 | `decision` | varchar(1000) |  |  | Ra quyết định giải quyết bồi thường |
| 16 | `funding` | varchar(1000) |  |  | Cấp kinh phí bồi thường |
| 17 | `payment` | varchar(1000) |  |  | Chi trả tiền bồi thường |
| 18 | `suspension` | varchar(1000) |  |  | Hoãn/Tạm đình chỉ/Đình chỉ giải quyết |
| 19 | `lawsuit` | varchar(1000) |  |  | Khởi kiện yêu cầu Tòa án giải quyết |
| 20 | `honour` | varchar(1000) |  |  | Phục hồi danh dự |
| 21 | `sort_order` | integer | x | 0 | Thứ tự trong nhóm lĩnh vực |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `tt08_m05_row_period_id_fkey`: `(period_id)` → [`btnn.tt08_period`](#btnn-tt08-period) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_tt08_m05_origin`: `(((origin) = ANY (ARRAY['SYSTEM', 'MANUAL'])))`
- Chỉ mục `ix_tt08_m05_row_period`: `(period_id, damage_field, sort_order)`

<a id="btnn-tt08-indicator"></a>

##### `btnn.tt08_indicator`

Giá trị chỉ tiêu GỐC của Mẫu 03/04 theo lĩnh vực - chỉ tiêu công thức tính lúc đọc

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `period_id` | uuid | x |  | Kỳ báo cáo |
| 3 | `form_code` | varchar(5) | x |  | Biểu mẫu: M03 Tổng hợp tình hình, M04 Tình hình hoàn trả |
| 4 | `damage_field` | varchar(50) | x |  | Lĩnh vực phát sinh thiệt hại [DM_22] |
| 5 | `indicator_no` | integer | x |  | Số chỉ tiêu theo đánh số của biểu mẫu gốc |
| 6 | `indicator_value` | numeric(18,0) | x | 0 | Giá trị: số vụ việc hoặc số tiền (nghìn đồng), không âm |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_tt08_indicator`: `(period_id, form_code, damage_field, indicator_no)`
- Khóa ngoại `tt08_indicator_period_id_fkey`: `(period_id)` → [`btnn.tt08_period`](#btnn-tt08-period) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_tt08_indicator_form`: `(((form_code) = ANY (ARRAY['M03', 'M04'])))`
- Ràng buộc `ck_tt08_indicator_value`: `((indicator_value >= (0)))`

<a id="btnn-tt08-member-exclusion"></a>

##### `btnn.tt08_member_exclusion`

Đơn vị thành viên bị loại khỏi kỳ tổng hợp TT08 [BR-BTNN-BC-012]

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `period_id` | uuid | x |  | Kỳ tổng hợp (phạm vi AGGREGATE) |
| 3 | `member_unit_id` | uuid | x |  | Đơn vị thành viên bị loại - admin.org_unit.id |
| 4 | `member_unit_name` | varchar(255) |  |  | Tên đơn vị lúc loại trừ |
| 5 | `reason` | varchar(1000) | x |  | Lý do loại trừ - bắt buộc |
| 6 | `excluded_by_name` | varchar(255) |  |  | Họ tên cán bộ đầu mối loại trừ |
| 7 | `excluded_at` | timestamptz | x | now() | Thời điểm loại trừ |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_tt08_member_exclusion`: `(period_id, member_unit_id)`
- Khóa ngoại `tt08_member_exclusion_period_id_fkey`: `(period_id)` → [`btnn.tt08_period`](#btnn-tt08-period) `(id)` ON DELETE CASCADE

#### 3.3.31. Báo cáo công tác BTNN - `BTNN_BC_CONG_TAC`

Menu: Bồi thường nhà nước. Báo cáo Công tác BTNN (Mẫu 41/42/43 BTNN, Mẫu số 04 TT 08/2019) của Sở Tư pháp và báo cáo tổng hợp của Bộ Tư pháp; thay menu Kỳ báo cáo TT08 cũ.

| Bảng | Mô tả |
|---|---|
| [`btnn.work_report`](#btnn-work-report) | Báo cáo Công tác BTNN (SRS 4.3.3.26): bộ 04 biểu mẫu Mẫu 41/42/43 BTNN và Mẫu số 04 (TT 08/2019) của một Sở Tư pháp theo cặp Năm báo cáo - Loại kỳ báo cáo, hoặc báo cáo tổng hợp của Bộ Tư pháp; trình ký qua luồng chung (owner_type work_report) |

<a id="btnn-work-report"></a>

##### `btnn.work_report`

Báo cáo Công tác BTNN (SRS 4.3.3.26): bộ 04 biểu mẫu Mẫu 41/42/43 BTNN và Mẫu số 04 (TT 08/2019) của một Sở Tư pháp theo cặp Năm báo cáo - Loại kỳ báo cáo, hoặc báo cáo tổng hợp của Bộ Tư pháp; trình ký qua luồng chung (owner_type work_report)

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `scope` | varchar(10) | x |  | PROVINCE báo cáo của một Sở Tư pháp; MINISTRY báo cáo tổng hợp của Bộ Tư pháp (tối đa một báo cáo mỗi kỳ) |
| 3 | `unit_id` | uuid |  |  | Sở Tư pháp lập báo cáo (admin.org_unit.id); trống ở báo cáo của Bộ |
| 4 | `unit_name` | varchar(255) | x |  | Tên đơn vị báo cáo tại thời điểm lập (Sở Tư pháp hoặc Bộ Tư pháp) |
| 5 | `report_year` | integer | x |  | Năm báo cáo |
| 6 | `period_type` | varchar(20) | x |  | Loại kỳ báo cáo: ACTUAL số liệu thực tế (01/01 - 31/10), OFFICIAL số liệu thống kê chính thức (01/01 - 31/12) |
| 7 | `from_date` | date | x |  | Thời gian số liệu: từ ngày (01/01 của năm báo cáo) |
| 8 | `to_date` | date | x |  | Thời gian số liệu: đến ngày (31/10 hoặc 31/12 của năm báo cáo) |
| 9 | `status` | varchar(20) | x | 'ENTERING' | Trạng thái: ENTERING Đang nhập liệu, REVIEW Chờ duyệt, RETURNED Bị trả lại, ISSUED Đã ban hành |
| 10 | `returned_by` | varchar(10) |  |  | Bị trả lại do ai: LEADER Lãnh đạo Từ chối, MINISTRY Bộ Tư pháp trả lại báo cáo Đã ban hành của Sở; giữ giá trị của lần trả gần nhất kể cả khi đã gửi lại |
| 11 | `returned_reason` | text |  |  | Lý do bị trả lại của lần trả gần nhất |
| 12 | `returned_by_name` | varchar(255) |  |  | Họ tên người từ chối / trả lại của lần trả gần nhất |
| 13 | `returned_at` | timestamptz |  |  | Thời điểm bị trả lại gần nhất |
| 14 | `returned_level` | integer |  |  | Cấp phê duyệt của Lãnh đạo từ chối (trống khi Bộ Tư pháp trả lại) |
| 15 | `preparer_id` | uuid |  |  | Cán bộ lập báo cáo = người thực hiện Gửi phê duyệt gần nhất (admin.account.id); trước lần trình đầu là người tạo |
| 16 | `preparer_name` | varchar(255) |  |  | Họ tên người lập báo cáo |
| 17 | `last_submitted_at` | timestamptz |  |  | Thời điểm Gửi phê duyệt gần nhất |
| 18 | `issued_at` | timestamptz |  |  | Thời điểm Lãnh đạo cấp cuối Ký duyệt, báo cáo Đã ban hành (Sở: đồng thời gửi Bộ Tư pháp) |
| 19 | `issuer_name` | varchar(255) |  |  | Họ tên Lãnh đạo cấp cuối ký ban hành |
| 20 | `m41` | jsonb | x | '{}' | Mẫu 41/BTNN dạng JSON: {rows:[{group (I..VI), requester, address, agency, situation, difficulty, note, unitName}]} |
| 21 | `m42` | jsonb | x | '{}' | Mẫu 42/BTNN dạng JSON: {year, reportDate, items:{<mã mục>: nội dung}} |
| 22 | `m43` | jsonb | x | '{}' | Mẫu 43/BTNN dạng JSON: {groups:{I..VI:{c3..c27: số}}}; ô tổng cột 2, 11, 17 tính khi đọc, không lưu |
| 23 | `m04` | jsonb | x | '{}' | Mẫu số 04 (TT 08/2019) dạng JSON: {groups:{I..VI:{c2..c15: số}}}; ô tổng cột 3, 12 tính khi đọc, không lưu |
| 24 | `auto_data` | jsonb |  |  | Báo cáo của Bộ: số liệu 04 biểu mẫu tự tổng hợp lần gần nhất {m41, m42, m43, m04} để so với số Bộ đã sửa; trống ở báo cáo của Sở |
| 25 | `aggregated_at` | timestamptz |  |  | Báo cáo của Bộ: thời điểm tổng hợp từ các Sở gần nhất |
| 26 | `aggregated_count` | integer |  |  | Báo cáo của Bộ: số Sở Tư pháp đã gửi (Đã ban hành) tại lần tổng hợp gần nhất |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_work_report_dates`: `((to_date >= from_date))`
- Ràng buộc `ck_work_report_period_type`: `(((period_type) = ANY ((ARRAY['ACTUAL', 'OFFICIAL']))))`
- Ràng buộc `ck_work_report_province_unit`: `((((scope) <> 'PROVINCE') OR (unit_id IS NOT NULL)))`
- Ràng buộc `ck_work_report_returned_by`: `(((returned_by IS NULL) OR ((returned_by) = ANY ((ARRAY['LEADER', 'MINISTRY'])))))`
- Ràng buộc `ck_work_report_scope`: `(((scope) = ANY ((ARRAY['PROVINCE', 'MINISTRY']))))`
- Ràng buộc `ck_work_report_status`: `(((status) = ANY ((ARRAY['ENTERING', 'REVIEW', 'RETURNED', 'ISSUED']))))`
- Chỉ mục `ix_work_report_period`: `(report_year DESC, period_type, scope, status)`
- Chỉ mục duy nhất `uq_work_report_period`: `(scope, COALESCE(unit_id, '00000000-0000-0000-0000-000000000000'), report_year, period_type)` `WHERE (NOT is_deleted)`

#### 3.3.32. Cấu hình luồng báo cáo phân hệ Bồi thường nhà nước - `BTNN_LUONG_BAO_CAO`

Menu: Báo cáo quản lý BTNN. Đơn vị lập báo cáo thay (UC604) khai ở popup đơn vị - bảng admin.org_unit_proxy.

| Bảng | Mô tả |
|---|---|
| [`btnn.report_flow`](#btnn-report-flow) | Cấu hình luồng báo cáo phân hệ BTNN - §4.3.3.27 |
| [`btnn.report_flow_sender`](#btnn-report-flow-sender) | Đơn vị lập báo cáo của một cấu hình luồng - chọn nhiều |
| [`btnn.report_flow_usage`](#btnn-report-flow-usage) | Kỳ báo cáo đã tổng hợp theo luồng động - căn cứ chặn xóa [BR-BTNN-CHBC-007] |

<a id="btnn-report-flow"></a>

##### `btnn.report_flow`

Cấu hình luồng báo cáo phân hệ BTNN - §4.3.3.27

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `code` | varchar(50) | x |  | Mã cấu hình CHBC-YYYY-XXX, hệ thống tự sinh |
| 3 | `form_code` | varchar(20) | x |  | Tên biểu mẫu báo cáo: TT08_ALL bộ Mẫu 01/03/04/05, hoặc riêng M01, M03, M04, M05 |
| 4 | `receiver_unit_id` | uuid | x |  | Đơn vị nhận báo cáo [DM_DON_VI] - duy nhất [BR-BTNN-CHBC-001] |
| 5 | `status` | varchar(20) | x | 'ACTIVE' | Trạng thái: ACTIVE Hoạt động, SUSPENDED Tạm ngưng [BR-BTNN-CHBC-006] |
| 6 | `from_date` | date |  |  | Từ ngày áp dụng, trống là không giới hạn [BR-BTNN-CHBC-004] |
| 7 | `to_date` | date |  |  | Đến ngày áp dụng, trống là không giới hạn [BR-BTNN-CHBC-004] |
| 8 | `note` | varchar(1000) |  |  | Ghi chú lý do khai báo luồng riêng |
| 9 | `created_by_account_id` | uuid |  |  | admin.account.id của cán bộ khai báo |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_report_flow_code`: `(code)`
- Ràng buộc `ck_report_flow_dates`: `(((from_date IS NULL) OR (to_date IS NULL) OR (to_date >= from_date)))`
- Ràng buộc `ck_report_flow_form`: `(((form_code) = ANY (ARRAY['TT08_ALL', 'M01', 'M03', 'M04', 'M05'])))`
- Ràng buộc `ck_report_flow_status`: `(((status) = ANY (ARRAY['ACTIVE', 'SUSPENDED'])))`

<a id="btnn-report-flow-sender"></a>

##### `btnn.report_flow_sender`

Đơn vị lập báo cáo của một cấu hình luồng - chọn nhiều

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `flow_id` | uuid | x |  | Cấu hình luồng báo cáo |
| 3 | `unit_id` | uuid | x |  | Đơn vị lập báo cáo [DM_DON_VI] - admin.org_unit.id |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_report_flow_sender`: `(flow_id, unit_id)`
- Khóa ngoại `report_flow_sender_flow_id_fkey`: `(flow_id)` → [`btnn.report_flow`](#btnn-report-flow) `(id)` ON DELETE CASCADE
- Chỉ mục `ix_report_flow_sender_unit`: `(unit_id)`

<a id="btnn-report-flow-usage"></a>

##### `btnn.report_flow_usage`

Kỳ báo cáo đã tổng hợp theo luồng động - căn cứ chặn xóa [BR-BTNN-CHBC-007]

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `flow_id` | uuid | x |  | Cấu hình luồng đã áp dụng |
| 3 | `period_id` | uuid | x |  | Kỳ báo cáo TT08 đã duyệt theo luồng |
| 4 | `sender_unit_id` | uuid | x |  | Đơn vị lập báo cáo của kỳ |
| 5 | `applied_at` | timestamptz | x | now() | Ngày tổng hợp (lúc đơn vị nhận duyệt kỳ) |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_report_flow_usage`: `(flow_id, period_id)`
- Khóa ngoại `report_flow_usage_flow_id_fkey`: `(flow_id)` → [`btnn.report_flow`](#btnn-report-flow) `(id)`
- Khóa ngoại `report_flow_usage_period_id_fkey`: `(period_id)` → [`btnn.tt08_period`](#btnn-tt08-period) `(id)`
- Chỉ mục `ixf_report_flow_usage_period_id`: `(period_id)`

#### 3.3.33. Cấu hình lựa chọn hình thức hiển thị thông tin về tình hình quản lý công tác BTNN - `BTNN_DB_CAU_HINH`

Menu: Dashboard. Các màn thống kê, báo cáo, dashboard còn lại không có bảng riêng - đọc từ các bảng nghiệp vụ.

| Bảng | Mô tả |
|---|---|
| [`btnn.btnn_dashboard_config`](#btnn-btnn-dashboard-config) | Cấu hình hình thức hiển thị Dashboard quản lý BTNN, dùng chung toàn hệ thống - SRS 4.3.3.28 MH02 |

<a id="btnn-btnn-dashboard-config"></a>

##### `btnn.btnn_dashboard_config`

Cấu hình hình thức hiển thị Dashboard quản lý BTNN, dùng chung toàn hệ thống - SRS 4.3.3.28 MH02

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `component_code` | varchar(50) | x |  | Thành phần hiển thị: màn phân tích TIME, REGION, FIELD, AGENCY, LEVEL, NATIONWIDE; thành phần màn tổng quan W_TREND, W_FIELD, W_GRADE, W_MAP, W_LEVEL, W_AGENCY |
| 3 | `scope` | varchar(20) | x |  | Áp dụng tại: ANALYSIS Màn hình phân tích, OVERVIEW Màn hình tổng quan |
| 4 | `chart_type` | varchar(20) | x |  | Loại biểu đồ mặc định: BAR cột, PIE tròn, SINE hình sin, MAP bản đồ (chỉ thành phần Bản đồ) |
| 5 | `default_indicator` | varchar(50) |  |  | Chỉ tiêu mặc định của màn phân tích: GRADE_DISTRIBUTION, AVG_SCORE, BTP_SCORE, SELF_SCORE, ACCEPTED, RESOLVED, PAID_AMOUNT; thành phần màn tổng quan để trống |
| 6 | `display_order` | smallint | x |  | Thứ tự hiển thị 1-99 |
| 7 | `status` | varchar(20) | x | 'APPLIED' | Trạng thái: APPLIED Áp dụng, NOT_APPLIED Không áp dụng (thành phần tổng quan không hiển thị, màn phân tích dùng mặc định hệ thống) |
| 8 | `updated_by_account_id` | uuid |  |  | admin.account.id của người cập nhật gần nhất - cột Người cập nhật của MH02 |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_btnn_dashboard_config_component`: `(component_code)`
- Ràng buộc `ck_btnn_dashboard_config_chart`: `(((chart_type) = ANY (ARRAY['BAR', 'PIE', 'SINE', 'MAP'])))`
- Ràng buộc `ck_btnn_dashboard_config_order`: `(((display_order >= 1) AND (display_order <= 99)))`
- Ràng buộc `ck_btnn_dashboard_config_scope`: `(((scope) = ANY (ARRAY['ANALYSIS', 'OVERVIEW'])))`
- Ràng buộc `ck_btnn_dashboard_config_status`: `(((status) = ANY (ARRAY['APPLIED', 'NOT_APPLIED'])))`

### 3.4. Quản trị hệ thống (QTHT)

#### 3.4.1. Quản lý nội dung (CMS) - `QTHT_CMS`

Gồm cả các màn con Slider, Liên kết, Nội dung trang chủ và đầu/chân trang cổng khách hàng.

| Bảng | Mô tả |
|---|---|
| [`admin.cms_layout_version`](#admin-cms-layout-version) | Phiên bản bố cục của một vùng cổng khách hàng, đi qua quy trình duyệt; cổng chỉ đọc bản đã duyệt mới nhất của vùng. |
| [`admin.cms_layout_row`](#admin-cms-layout-row) | Dòng của một vùng trên cổng khách hàng (đầu trang, chân trang, trang chủ, thông tin liên hệ); mỗi dòng chứa các ô (admin.cms_layout_cell) xếp theo độ rộng. |
| [`admin.cms_layout_cell`](#admin-cms-layout-cell) | Ô của một dòng bố cục (admin.cms_layout_row): chỉ là nội dung HTML tự soạn, rộng theo tỷ lệ width so với các ô cùng dòng. |
| [`admin.cms_content_block`](#admin-cms-content-block) | Khối nội dung soạn được của Trang chủ cổng khách hàng. Mã khối bị ck_cms_block_code khoá cứng vì mỗi khối ứng một chỗ hiển thị có sẵn. |
| [`admin.cms_item`](#admin-cms-item) | Dữ liệu khai báo dùng chung của cổng khách hàng, phân biệt bằng type: LINK = liên kết hữu ích, SLIDER = ảnh băng chuyền trang chủ, NAV = mục menu ngang, TOPBAR = mục dải liên hệ trên cùng. |
| [`admin.cms_area_style`](#admin-cms-area-style) | Giao diện chung của đầu trang và chân trang cổng khách hàng: mỗi vùng đúng một dòng (cột area). Chỉ nhận màu #RRGGBB / #RRGGBBAA và số trong khoảng, không nhận CSS tự do. |
| [`admin.site_language`](#admin-site-language) | Ngôn ngữ hiển thị của cổng khách hàng. Nội dung cấu hình khai bản dịch theo đúng danh sách này. |

<a id="admin-cms-layout-version"></a>

##### `admin.cms_layout_version`

Phiên bản bố cục của một vùng cổng khách hàng, đi qua quy trình duyệt; cổng chỉ đọc bản đã duyệt mới nhất của vùng.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `area` | varchar(10) | x |  | Vùng: HEADER = đầu trang, FOOTER = chân trang, HOME = trang chủ, CONTACT = thông tin liên hệ, PAYMENT = hướng dẫn thanh toán |
| 3 | `version_no` | integer | x |  | Số phiên bản, tăng dần theo từng vùng (kể cả bản đã xóa - số không bao giờ dùng lại) |
| 4 | `status` | varchar(20) | x | 'DRAFT' | Trạng thái duyệt: DRAFT = lưu nháp, PENDING = chờ duyệt, APPROVED = đã duyệt, REJECTED = từ chối |
| 5 | `note` | varchar(500) |  |  | Ghi chú của người soạn về phiên bản này |
| 6 | `reject_reason` | varchar(1000) |  |  | Lý do từ chối (bắt buộc khi từ chối) |
| 7 | `submitted_by` | varchar(100) |  |  | Người gửi duyệt (tên đăng nhập) |
| 8 | `submitted_at` | timestamptz |  |  | Thời điểm gửi duyệt |
| 9 | `approved_by` | varchar(100) |  |  | Người duyệt hoặc từ chối (tên đăng nhập) |
| 10 | `approved_at` | timestamptz |  |  | Thời điểm duyệt hoặc từ chối; bản đã duyệt có thời điểm lớn nhất của vùng là bản đang áp dụng trên cổng |
| 11 | `decision_comment` | varchar(1000) |  |  | Ý kiến của người duyệt khi phê duyệt hoặc từ chối (bắt buộc) |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_cms_layout_version_area_no`: `(area, version_no)`
- Ràng buộc `ck_cms_layout_version_area`: `(((area) = ANY (ARRAY['HEADER', 'FOOTER', 'HOME', 'CONTACT', 'PAYMENT'])))`
- Ràng buộc `ck_cms_layout_version_status`: `(((status) = ANY (ARRAY['DRAFT', 'PENDING', 'APPROVED', 'REJECTED'])))`
- Ràng buộc `ck_cms_layout_version_version_no`: `((version_no >= 1))`
- Chỉ mục `ix_cms_layout_version_status`: `(area, status, approved_at)`

<a id="admin-cms-layout-row"></a>

##### `admin.cms_layout_row`

Dòng của một vùng trên cổng khách hàng (đầu trang, chân trang, trang chủ, thông tin liên hệ); mỗi dòng chứa các ô (admin.cms_layout_cell) xếp theo độ rộng.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `area` | varchar(10) | x |  | Vùng: HEADER = đầu trang, FOOTER = chân trang, HOME = trang chủ, CONTACT = thông tin liên hệ (trang Hỗ trợ), PAYMENT = hướng dẫn thanh toán phí cấp mã |
| 3 | `sort_order` | integer | x | 0 | Thứ tự dòng từ trên xuống trong vùng |
| 4 | `gap` | integer | x | 30 | Khoảng cách giữa các ô trong dòng, px (0-120) |
| 5 | `margin_top` | integer | x | 0 | Khoảng cách từ dòng trên tới dòng này (phía ngoài viền trên), px (0-120) |
| 6 | `padding_top` | integer | x | 0 | Khoảng đệm trong dòng, phía trên, px (0-120) |
| 7 | `padding_bottom` | integer | x | 0 | Khoảng đệm trong dòng, phía dưới, px (0-120) |
| 8 | `padding_x` | integer |  |  | Khoảng đệm hai bên của dòng, px (0-200); trống thì theo mặc định của vùng |
| 9 | `bg_color` | varchar(9) |  |  | Nền riêng của dòng (#RRGGBB / #RRGGBBAA); trống thì dòng nằm trên nền chung của vùng |
| 10 | `text_color` | varchar(9) |  |  | Màu chữ riêng của dòng; trống thì theo màu chữ chung |
| 11 | `font_size` | numeric(4,1) |  |  | Cỡ chữ riêng của dòng, px (8-24); trống thì theo cỡ chữ chung |
| 12 | `v_align` | varchar(6) | x | 'START' | Căn các ô theo chiều dọc: START, CENTER, END |
| 13 | `border_top_color` | varchar(9) | x | '#FFFFFF14' | Màu kẻ ngang phía trên dòng, #RRGGBB hoặc #RRGGBBAA |
| 14 | `border_top_width` | integer | x | 0 | Độ dày kẻ ngang phía trên, px (0-10); 0 là không kẻ |
| 15 | `border_bottom_color` | varchar(9) | x | '#FFFFFF14' | Màu kẻ ngang phía dưới dòng, #RRGGBB hoặc #RRGGBBAA |
| 16 | `border_bottom_width` | integer | x | 0 | Độ dày kẻ ngang phía dưới, px (0-10); 0 là không kẻ |
| 17 | `shadow` | boolean | x | false | Đổ bóng nhẹ phía dưới dòng |
| 18 | `is_visible` | boolean | x | true | Bật/tắt hiển thị cả dòng |
| 19 | `radius` | integer | x | 0 | Bo góc của dòng, px (0-32); 0 là vuông góc |
| 20 | `frame_width` | integer | x | 0 | Độ dày viền bao quanh dòng (khung thẻ), px (0-10); 0 là không viền |
| 21 | `frame_color` | varchar(9) | x | '#E2E8F0' | Màu viền bao quanh dòng, #RRGGBB hoặc #RRGGBBAA |
| 22 | `max_width` | integer |  |  | Bề rộng tối đa của dòng, px (320-2400), canh giữa; trống thì tràn hết bề ngang của vùng |
| 23 | `version_id` | uuid | x |  | Phiên bản bố cục (admin.cms_layout_version) chứa dòng này; cột area giữ lại cho khớp với phiên bản |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `cms_layout_row_version_id_fkey`: `(version_id)` → [`admin.cms_layout_version`](#admin-cms-layout-version) `(id)`
- Ràng buộc `ck_cms_layout_row_area`: `(((area) = ANY (ARRAY['HEADER', 'FOOTER', 'HOME', 'CONTACT', 'PAYMENT'])))`
- Ràng buộc `ck_cms_layout_row_bg_color`: `(((bg_color IS NULL) OR ((bg_color) ~ '^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$')))`
- Ràng buộc `ck_cms_layout_row_border_bot_color`: `(((border_bottom_color) ~ '^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$'))`
- Ràng buộc `ck_cms_layout_row_border_bot_width`: `(((border_bottom_width >= 0) AND (border_bottom_width <= 10)))`
- Ràng buộc `ck_cms_layout_row_border_top_color`: `(((border_top_color) ~ '^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$'))`
- Ràng buộc `ck_cms_layout_row_border_top_width`: `(((border_top_width >= 0) AND (border_top_width <= 10)))`
- Ràng buộc `ck_cms_layout_row_font_size`: `(((font_size IS NULL) OR ((font_size >= (8)) AND (font_size <= (24)))))`
- Ràng buộc `ck_cms_layout_row_frame_color`: `(((frame_color) ~ '^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$'))`
- Ràng buộc `ck_cms_layout_row_frame_width`: `(((frame_width >= 0) AND (frame_width <= 10)))`
- Ràng buộc `ck_cms_layout_row_gap`: `(((gap >= 0) AND (gap <= 120)))`
- Ràng buộc `ck_cms_layout_row_margin_top`: `(((margin_top >= 0) AND (margin_top <= 120)))`
- Ràng buộc `ck_cms_layout_row_max_width`: `(((max_width IS NULL) OR ((max_width >= 320) AND (max_width <= 2400))))`
- Ràng buộc `ck_cms_layout_row_padding_bot`: `(((padding_bottom >= 0) AND (padding_bottom <= 120)))`
- Ràng buộc `ck_cms_layout_row_padding_top`: `(((padding_top >= 0) AND (padding_top <= 120)))`
- Ràng buộc `ck_cms_layout_row_padding_x`: `(((padding_x IS NULL) OR ((padding_x >= 0) AND (padding_x <= 200))))`
- Ràng buộc `ck_cms_layout_row_radius`: `(((radius >= 0) AND (radius <= 32)))`
- Ràng buộc `ck_cms_layout_row_text_color`: `(((text_color IS NULL) OR ((text_color) ~ '^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$')))`
- Ràng buộc `ck_cms_layout_row_v_align`: `(((v_align) = ANY (ARRAY['START', 'CENTER', 'END'])))`
- Chỉ mục `ix_cms_layout_row_area`: `(area, sort_order)`
- Chỉ mục `ix_cms_layout_row_version`: `(version_id, sort_order)`

<a id="admin-cms-layout-cell"></a>

##### `admin.cms_layout_cell`

Ô của một dòng bố cục (admin.cms_layout_row): chỉ là nội dung HTML tự soạn, rộng theo tỷ lệ width so với các ô cùng dòng.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `row_id` | uuid | x |  | Dòng chứa ô |
| 3 | `sort_order` | integer | x | 0 | Thứ tự trong dòng, từ trái sang phải |
| 4 | `content` | text |  |  | Nội dung HTML đã lọc bởi CmsHtmlSanitizer: chữ, biểu tượng, danh sách tham số (data-source), nút chức năng (data-action) |
| 5 | `translations` | jsonb | x | '{}' | Nội dung theo ngôn ngữ khác: {"en": {"content": "..."}} |
| 6 | `width` | numeric(3,1) | x | 1 | Tỷ lệ độ rộng so với các ô cùng dòng, từ 0,5 đến 4 |
| 7 | `align` | varchar(6) | x | 'LEFT' | Căn nội dung trong ô: LEFT, CENTER, RIGHT |
| 8 | `is_visible` | boolean | x | true | Bật/tắt hiển thị ô |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `cms_layout_cell_row_id_fkey`: `(row_id)` → [`admin.cms_layout_row`](#admin-cms-layout-row) `(id)`
- Ràng buộc `ck_cms_layout_cell_align`: `(((align) = ANY (ARRAY['LEFT', 'CENTER', 'RIGHT'])))`
- Ràng buộc `ck_cms_layout_cell_width`: `(((width >= 0.5) AND (width <= (4))))`
- Chỉ mục `ix_cms_layout_cell_row_id`: `(row_id, sort_order)`

<a id="admin-cms-content-block"></a>

##### `admin.cms_content_block`

Khối nội dung soạn được của Trang chủ cổng khách hàng. Mã khối bị ck_cms_block_code khoá cứng vì mỗi khối ứng một chỗ hiển thị có sẵn.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `code` | varchar(30) | x |  | Mã khối, khóa cứng bởi ck_cms_block_code vì mỗi mã ứng một chỗ hiển thị có sẵn. |
| 3 | `title` | varchar(100) |  |  | Tiêu đề khối. Hai khối WELCOME/URGENT cố ý để trống. |
| 4 | `content` | text |  |  | Nội dung HTML do trình soạn thảo trực quan sinh ra, đã lọc theo danh sách trắng (CmsHtmlSanitizer) trước khi lưu |
| 5 | `file_id` | uuid |  |  | Tệp biểu mẫu đính kèm khối, khách tải về từ Trang chủ. |
| 6 | `translations` | jsonb | x | '{}' | Bản dịch ngoài tiếng Việt theo mã ngôn ngữ: {"en": {"title": "...", "content": "<p>...</p>"}}. HTML đã lọc qua CmsHtmlSanitizer |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `cms_content_block_code_key`: `(code)`
- Khóa ngoại `cms_content_block_file_id_fkey`: `(file_id)` → [`admin.file_object`](#admin-file-object) `(id)`
- Ràng buộc `ck_cms_block_code`: `(((code) = ANY (ARRAY['HOME_BODY', 'TEMPLATE_MODAL', 'SUPPORT_CONTACT', 'PAYMENT_GUIDE', 'HEADER_BRAND', 'FOOTER_ORG', 'FOOTER_LINKS', 'FOOTER_LEGAL', 'FOOTER_BOTTOM'])))`
- Chỉ mục `ixf_cms_content_block_file_id`: `(file_id)`

<a id="admin-cms-item"></a>

##### `admin.cms_item`

Dữ liệu khai báo dùng chung của cổng khách hàng, phân biệt bằng type: LINK = liên kết hữu ích, SLIDER = ảnh băng chuyền trang chủ, NAV = mục menu ngang, TOPBAR = mục dải liên hệ trên cùng.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính (giữ nguyên id của bản ghi ở bảng cũ) |
| 2 | `type` | varchar(10) | x |  | Loại: LINK, SLIDER, NAV, TOPBAR |
| 3 | `name` | varchar(255) | x |  | Tên/nhãn hiển thị bằng ngôn ngữ gốc; với slider đồng thời là văn bản thay thế khi ảnh lỗi |
| 4 | `url` | varchar(500) |  |  | Đích khi bấm: liên kết (http/https), mục menu (đường dẫn trong cổng, http/https, mailto:, tel:, #lien-ket cho menu ngang), slider (tùy chọn) |
| 5 | `icon` | varchar(30) |  |  | Tên biểu tượng trong danh sách của CmsHtmlSanitizer.ICONS; chỉ mục menu (NAV, TOPBAR) |
| 6 | `file_id` | uuid |  |  | Ảnh của slider (admin.file_object); chỉ slider, bắt buộc với slider |
| 7 | `open_new_tab` | boolean | x | false | Mở ở tab mới |
| 8 | `sort_order` | integer | x | 0 | Thứ tự trong cùng loại |
| 9 | `is_visible` | boolean | x | true | Bật/tắt hiển thị trên cổng; slider tối đa 10 mục đang hiển thị [BR-CMS-002] |
| 10 | `translations` | jsonb | x | '{}' | Tên theo ngôn ngữ khác: {"en": {"name": "..."}} |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `cms_item_file_id_fkey`: `(file_id)` → [`admin.file_object`](#admin-file-object) `(id)`
- Ràng buộc `ck_cms_item_icon`: `(((icon IS NULL) OR ((type) = ANY (ARRAY['NAV', 'TOPBAR']))))`
- Ràng buộc `ck_cms_item_link_url`: `((((type) <> 'LINK') OR ((url) ~* '^https?://')))`
- Ràng buộc `ck_cms_item_menu_href`: `((((type) <> ALL (ARRAY['NAV', 'TOPBAR'])) OR ((url) ~* '^(https?://|mailto:|tel:)') OR ((url) ~ '^/([^/\\]|$)') OR (((url) = '#lien-ket') AND ((type) = 'NAV'))))`
- Ràng buộc `ck_cms_item_slider_file`: `((((type) = 'SLIDER') = (file_id IS NOT NULL)))`
- Ràng buộc `ck_cms_item_type`: `(((type) = ANY (ARRAY['LINK', 'SLIDER', 'NAV', 'TOPBAR'])))`
- Ràng buộc `ck_cms_item_url_required`: `((((type) = 'SLIDER') OR (url IS NOT NULL)))`
- Chỉ mục `ix_cms_item_type`: `(type, sort_order)`
- Chỉ mục `ixf_cms_item_file_id`: `(file_id)`

<a id="admin-cms-area-style"></a>

##### `admin.cms_area_style`

Giao diện chung của đầu trang và chân trang cổng khách hàng: mỗi vùng đúng một dòng (cột area). Chỉ nhận màu #RRGGBB / #RRGGBBAA và số trong khoảng, không nhận CSS tự do.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `area` | varchar(10) | x |  | Vùng áp dụng: HEADER (đầu trang) hoặc FOOTER (chân trang); mỗi vùng đúng một dòng |
| 3 | `bg_from` | varchar(9) | x |  | Nền chung của vùng, điểm đầu của chuyển màu (trùng bg_to thì là một màu) |
| 4 | `bg_to` | varchar(9) | x |  | Nền chung của vùng, điểm cuối của chuyển màu |
| 5 | `bg_angle` | integer | x |  | Góc chuyển màu nền, độ (0-360) |
| 6 | `text_color` | varchar(9) | x |  | Màu chữ trên nền chung |
| 7 | `link_color` | varchar(9) | x |  | Màu liên kết trên nền chung |
| 8 | `link_hover_color` | varchar(9) | x |  | Màu liên kết trên nền chung khi rê chuột |
| 9 | `badge_bg_color` | varchar(9) | x |  | Màu nền biểu tượng tròn / logo (data-variant=badge) trong nội dung của vùng |
| 10 | `badge_border_color` | varchar(9) | x |  | Màu viền biểu tượng tròn / logo |
| 11 | `badge_color` | varchar(9) | x |  | Màu biểu tượng tròn |
| 12 | `nav_text_color` | varchar(9) |  |  | Chỉ HEADER: màu chữ của mục menu ngang |
| 13 | `nav_active_color` | varchar(9) |  |  | Chỉ HEADER: màu chữ và gạch chân của mục menu ngang đang mở |
| 14 | `nav_underline_width` | integer |  |  | Chỉ HEADER: độ dày gạch chân mục menu ngang đang mở, px (0-10) |
| 15 | `badge_size` | integer |  |  | Chỉ HEADER: đường kính biểu tượng tròn / logo, px (24-120) |
| 16 | `badge_shadow` | boolean |  |  | Chỉ HEADER: đổ bóng cho biểu tượng tròn / logo |
| 17 | `border_color` | varchar(9) |  |  | Chỉ FOOTER: màu viền trên của chân trang |
| 18 | `border_width` | integer |  |  | Chỉ FOOTER: độ dày viền trên, px (0-20); 0 là không viền |
| 19 | `font_size` | numeric(4,1) |  |  | Chỉ FOOTER: cỡ chữ nội dung, px (8-24) |
| 20 | `padding_top` | integer |  |  | Chỉ FOOTER: khoảng đệm phía trên, px (0-120) |
| 21 | `padding_bottom` | integer |  |  | Chỉ FOOTER: khoảng đệm phía dưới, px (0-120) |
| 22 | `max_width` | integer |  |  | Chỉ FOOTER: bề rộng tối đa của lưới, px (600-2400) |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_cms_area_style_area`: `(area)`
- Ràng buộc `ck_cms_area_style_area`: `(((area) = ANY (ARRAY['HEADER', 'FOOTER'])))`
- Ràng buộc `ck_cms_area_style_badge_bg`: `(((badge_bg_color) ~ '^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$'))`
- Ràng buộc `ck_cms_area_style_badge_border`: `(((badge_border_color) ~ '^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$'))`
- Ràng buộc `ck_cms_area_style_badge_color`: `(((badge_color) ~ '^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$'))`
- Ràng buộc `ck_cms_area_style_badge_size`: `(((badge_size >= 24) AND (badge_size <= 120)))`
- Ràng buộc `ck_cms_area_style_bg_angle`: `(((bg_angle >= 0) AND (bg_angle <= 360)))`
- Ràng buộc `ck_cms_area_style_bg_from`: `(((bg_from) ~ '^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$'))`
- Ràng buộc `ck_cms_area_style_bg_to`: `(((bg_to) ~ '^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$'))`
- Ràng buộc `ck_cms_area_style_border_color`: `(((border_color) ~ '^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$'))`
- Ràng buộc `ck_cms_area_style_border_width`: `(((border_width >= 0) AND (border_width <= 20)))`
- Ràng buộc `ck_cms_area_style_font_size`: `(((font_size >= (8)) AND (font_size <= (24))))`
- Ràng buộc `ck_cms_area_style_footer_cols`: `((((area) <> 'FOOTER') OR ((border_color IS NOT NULL) AND (border_width IS NOT NULL) AND (font_size IS NOT NULL) AND (padding_top IS NOT NULL) AND (padding_bottom IS NOT NULL) AND (max_width IS NOT NULL))))`
- Ràng buộc `ck_cms_area_style_header_cols`: `((((area) <> 'HEADER') OR ((nav_text_color IS NOT NULL) AND (nav_active_color IS NOT NULL) AND (nav_underline_width IS NOT NULL) AND (badge_size IS NOT NULL) AND (badge_shadow IS NOT NULL))))`
- Ràng buộc `ck_cms_area_style_link_color`: `(((link_color) ~ '^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$'))`
- Ràng buộc `ck_cms_area_style_link_hover`: `(((link_hover_color) ~ '^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$'))`
- Ràng buộc `ck_cms_area_style_max_width`: `(((max_width >= 600) AND (max_width <= 2400)))`
- Ràng buộc `ck_cms_area_style_nav_active`: `(((nav_active_color) ~ '^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$'))`
- Ràng buộc `ck_cms_area_style_nav_text`: `(((nav_text_color) ~ '^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$'))`
- Ràng buộc `ck_cms_area_style_padding_bot`: `(((padding_bottom >= 0) AND (padding_bottom <= 120)))`
- Ràng buộc `ck_cms_area_style_padding_top`: `(((padding_top >= 0) AND (padding_top <= 120)))`
- Ràng buộc `ck_cms_area_style_text_color`: `(((text_color) ~ '^#[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$'))`
- Ràng buộc `ck_cms_area_style_underline`: `(((nav_underline_width >= 0) AND (nav_underline_width <= 10)))`

<a id="admin-site-language"></a>

##### `admin.site_language`

Ngôn ngữ hiển thị của cổng khách hàng. Nội dung cấu hình khai bản dịch theo đúng danh sách này.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  |  |
| 2 | `code` | varchar(10) | x |  | Mã ngôn ngữ (vi, en...), là khóa trong cột translations của các bảng cấu hình |
| 3 | `name` | varchar(50) | x |  | Tên ngôn ngữ viết bằng chính ngôn ngữ đó (Tiếng Việt, English) |
| 4 | `sort_order` | integer | x | 0 | Thứ tự hiện trên bộ chọn ngôn ngữ |
| 5 | `is_active` | boolean | x | true | Tắt thì cổng không cho chọn nữa, bản dịch đã khai vẫn giữ |
| 6 | `is_default` | boolean | x | false | Ngôn ngữ gốc - nội dung nằm ở cột chính; không tắt, không xóa được |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `site_language_code_key`: `(code)`
- Ràng buộc `ck_site_language_code`: `(((code) ~ '^[a-z]{2,3}(-[A-Z]{2})?$'))`
- Chỉ mục duy nhất `uq_site_language_default`: `((CASE WHEN is_default THEN is_default END))`

#### 3.4.2. Quản lý chức năng - `QTHT_QUYEN`

| Bảng | Mô tả |
|---|---|
| [`admin.permission`](#admin-permission) | Cây quyền chức năng - UC600 Quản lý quyền |
| [`admin.role_permission`](#admin-role-permission) | Bảng NỐI: vai trò có những chức năng nào. Đây là nguồn quyền DUY NHẤT của hệ thống. |

<a id="admin-permission"></a>

##### `admin.permission`

Cây quyền chức năng - UC600 Quản lý quyền

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `subsystem` | varchar(20) | x |  | PORTAL = Website Khách hàng, MOBILE = Ứng dụng Mobile, ADMIN = Website quản trị |
| 3 | `parent_id` | uuid |  |  | Nút cha trong cây chức năng. NULL là nhóm menu gốc. |
| 4 | `code` | varchar(50) | x |  | Mã chức năng, ví dụ QTHT_VAI_TRO. Là DỮ LIỆU - đổi mã là mất quyền của mọi vai trò đang trỏ tới. |
| 5 | `name_vi` | varchar(255) | x |  | Tên tiếng Việt hiện trên menu và cây phân quyền. |
| 6 | `name_en` | varchar(255) |  |  | Tên tiếng Anh. |
| 7 | `type` | varchar(10) | x |  | MENU sinh menu/route cho FE; API cấp quyền gọi endpoint |
| 8 | `path` | varchar(500) |  |  | MENU: route FE. API: mẫu đường dẫn endpoint, hỗ trợ ** của PathPattern |
| 9 | `http_method` | varchar(10) |  |  | Chỉ dùng cho type=API. NULL hoặc * nghĩa là mọi method |
| 10 | `icon` | varchar(100) |  |  | Tên biểu tượng antd, ví dụ CalendarOutlined. Sai tên thì menu không vẽ icon nào và không báo lỗi. |
| 11 | `sort_order` | integer |  |  | Thứ tự trong cùng một nhánh menu. |
| 12 | `is_active` | boolean | x | true | Còn hiệu lực hay không. Khác is_deleted: bản ghi tắt vẫn hiện trong danh sách quản trị, chỉ không dùng được ở nghiệp vụ. |
| 13 | `description` | varchar(500) |  |  | Mô tả chức năng, hiển thị ở khối chi tiết |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_permission_subsystem_code`: `(subsystem, code)`
- Khóa ngoại `permission_parent_id_fkey`: `(parent_id)` → [`admin.permission`](#admin-permission) `(id)`
- Ràng buộc `ck_permission_subsystem`: `(((subsystem) = ANY (ARRAY['PORTAL', 'MOBILE', 'ADMIN'])))`
- Ràng buộc `ck_permission_type`: `(((type) = ANY (ARRAY['MENU', 'API', 'HIDDEN'])))`
- Chỉ mục `ix_permission_menu_hien`: `(subsystem, sort_order)`
- Chỉ mục `ix_permission_parent`: `(parent_id)`
- Chỉ mục `ix_permission_subsystem`: `(subsystem, type)`

<a id="admin-role-permission"></a>

##### `admin.role_permission`

Bảng NỐI: vai trò có những chức năng nào. Đây là nguồn quyền DUY NHẤT của hệ thống.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `role_id` 🔑 | uuid | x |  | Vai trò được cấp quyền. |
| 2 | `permission_id` 🔑 | uuid | x |  | Chức năng vai trò được dùng. |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(role_id, permission_id)`
- Khóa ngoại `role_permission_permission_id_fkey`: `(permission_id)` → [`admin.permission`](#admin-permission) `(id)` ON DELETE CASCADE
- Khóa ngoại `role_permission_role_id_fkey`: `(role_id)` → [`admin.role`](#admin-role) `(id)` ON DELETE CASCADE
- Chỉ mục `ixf_role_permission_permission_id`: `(permission_id)`

#### 3.4.3. Quản lý vai trò - `QTHT_VAI_TRO`

| Bảng | Mô tả |
|---|---|
| [`admin.role`](#admin-role) | Vai trò - UC601 Quản lý vai trò |
| [`admin.account_role`](#admin-account-role) | Bảng NỐI: vai trò gán TRỰC TIẾP cho tài khoản. Quyền hiệu lực còn cộng thêm đường tài khoản -> nhóm -> vai trò. |

<a id="admin-role"></a>

##### `admin.role`

Vai trò - UC601 Quản lý vai trò

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `code` | varchar(50) | x |  | Mã vai trò. Là dữ liệu, không đổi. |
| 3 | `name_vi` | varchar(255) | x |  | Tên tiếng Việt của vai trò. |
| 4 | `name_en` | varchar(255) |  |  | Tên tiếng Anh của vai trò. |
| 5 | `subsystem` | varchar(20) | x |  | Phân hệ vai trò áp dụng - ngăn gán vai trò cán bộ cho tài khoản khách hàng. |
| 6 | `description` | varchar(1000) |  |  | Mô tả phạm vi công việc của vai trò. |
| 7 | `is_active` | boolean | x | true | Còn hiệu lực hay không. Khác is_deleted: bản ghi tắt vẫn hiện trong danh sách quản trị, chỉ không dùng được ở nghiệp vụ. |
| 8 | `account_type` | varchar(20) | x |  | Loại tài khoản áp dụng. Không gán được vai trò cho tài khoản khác loại - xem trigger mục 5. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `role_code_key`: `(code)`
- Ràng buộc `ck_role_account_type`: `(((account_type) = ANY ((ARRAY['STAFF', 'CUSTOMER']))))`
- Ràng buộc `ck_role_subsystem`: `(((subsystem) = ANY (ARRAY['PORTAL', 'MOBILE', 'ADMIN'])))`

<a id="admin-account-role"></a>

##### `admin.account_role`

Bảng NỐI: vai trò gán TRỰC TIẾP cho tài khoản. Quyền hiệu lực còn cộng thêm đường tài khoản -> nhóm -> vai trò.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `account_id` 🔑 | uuid | x |  | Tài khoản được gán vai trò. |
| 2 | `role_id` 🔑 | uuid | x |  | Vai trò gán TRỰC TIẾP cho tài khoản. |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(account_id, role_id)`
- Khóa ngoại `account_role_account_id_fkey`: `(account_id)` → [`admin.account`](#admin-account) `(id)` ON DELETE CASCADE
- Khóa ngoại `account_role_role_id_fkey`: `(role_id)` → [`admin.role`](#admin-role) `(id)` ON DELETE CASCADE
- Chỉ mục `ix_account_role_created`: `(role_id, created_at DESC)`

#### 3.4.4. Quản lý cơ cấu tổ chức - `QTHT_TO_CHUC`

| Bảng | Mô tả |
|---|---|
| [`admin.org_unit`](#admin-org-unit) | Cây đơn vị. Đơn vị giải thể thì đóng effective_to, KHÔNG xóa. |
| [`admin.org_unit_change`](#admin-org-unit-change) | Quyết định biến động tổ chức: sáp nhập, chia tách, giải thể, đổi tên. Append-only. |
| [`admin.org_unit_succession`](#admin-org-unit-succession) | Ánh xạ đơn vị cũ -> đơn vị kế thừa. Khóa ba cột nên chịu được cả sáp nhập (nhiều->một) lẫn chia tách (một->nhiều). |
| [`admin.org_unit_report_role`](#admin-org-unit-report-role) | Bảng NỐI: vai trò báo cáo BTNN [DM_46] của một đơn vị. Một đơn vị mang được nhiều vai trò cùng lúc. UC604. |
| [`admin.org_unit_proxy`](#admin-org-unit-proxy) | unit_id được proxy_unit_id lập báo cáo thay. UC604. |

<a id="admin-org-unit"></a>

##### `admin.org_unit`

Cây đơn vị. Đơn vị giải thể thì đóng effective_to, KHÔNG xóa.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `parent_id` | uuid |  |  | Đơn vị cha. NULL là gốc cây. |
| 3 | `code` | varchar(50) | x |  | Mã đơn vị, duy nhất toàn hệ thống. |
| 4 | `name` | varchar(255) | x |  | Tên đơn vị. |
| 5 | `unit_type` | varchar(30) |  |  | INTERNAL = nội bộ (Bộ Tư pháp G15 và mọi đơn vị trực thuộc) \| EXTERNAL = cơ quan ngoài ngành. Quyết định loại tài khoản của cán bộ thuộc đơn vị. |
| 6 | `center_code` | varchar(20) |  |  | Trung tâm đăng ký [DM_08] mà đơn vị này thuộc về. Là cơ sở lọc data scope của cán bộ. |
| 7 | `address` | varchar(500) |  |  | Địa chỉ trụ sở. |
| 8 | `phone` | varchar(50) |  |  | Điện thoại liên hệ. |
| 9 | `email` | varchar(255) |  |  | Email liên hệ. |
| 10 | `sort_order` | integer | x | 0 | Thứ tự hiện trong cùng một cấp của cây. |
| 11 | `effective_from` | date | x | CURRENT_DATE | Ngày đơn vị bắt đầu hoạt động - dùng khi tra cứu cơ cấu tổ chức tại một mốc thời gian. |
| 12 | `effective_to` | date |  |  | NULL = còn hoạt động. Có giá trị = đã giải thể/sáp nhập từ ngày đó; xem admin.org_unit_change. |
| 13 | `is_active` | boolean | x | true | Còn hiệu lực hay không. Khác is_deleted: bản ghi tắt vẫn hiện trong danh sách quản trị, chỉ không dùng được ở nghiệp vụ. |
| 14 | `unit_level` | varchar(30) |  |  | DISTRICT (cấp huyện) chỉ còn cho dữ liệu lịch sử, không tạo mới. |
| 15 | `btnn_code` | varchar(50) |  |  | Mã định danh báo cáo bồi thường nhà nước. |
| 16 | `report_group_code` | varchar(50) |  |  | Nhóm báo cáo đơn vị thuộc về, dùng khi tổng hợp số liệu BTNN. |
| 17 | `tax_code` | varchar(50) |  |  | Mã số thuế của đơn vị, in trên biên lai thu phí. |
| 18 | `province_code` | varchar(50) |  |  | Tỉnh/thành của trụ sở. |
| 19 | `ward_code` | varchar(50) |  |  | Phường/xã của trụ sở. |
| 20 | `representative` | varchar(255) |  |  | Người đại diện của đơn vị. |
| 21 | `allow_report_period` | boolean | x | true | Đơn vị này có được mở kỳ báo cáo hay không. |
| 22 | `aggregator_unit_id` | uuid |  |  | Đầu mối tổng hợp trực tiếp - đơn vị nhận báo cáo của đơn vị này. |
| 23 | `short_name` | varchar(100) |  |  | Chữ viết tắt tên cơ quan, ghép vào số ký hiệu văn bản. Ví dụ: BTP, STP, UBND |
| 24 | `org_type` | varchar(30) |  |  | Loại cơ quan - mã danh mục DM_57 (BN = Bộ; PHONG = Phòng; BAN = Ban; SO_BAN_NGANH = Sở; TTP = UBND cấp Tỉnh/Thành phố; PX = UBND cấp Phường/Xã...). Trống = chưa phân loại. |
| 25 | `unit_scope` | varchar(20) |  |  | Cấp đơn vị: CENTRAL (Trung ương) hoặc LOCAL (Địa phương). Đơn vị gốc do người dùng chọn; đơn vị trực thuộc lấy theo cha và đi theo khi gốc đổi. Khác unit_level (bậc hành chính). Dùng xác định lựa chọn Chuyển hồ sơ cho (Không thụ lý) và phạm vi xem của Sở Tư pháp |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `org_unit_code_key`: `(code)`
- Khóa ngoại `org_unit_aggregator_unit_id_fkey`: `(aggregator_unit_id)` → [`admin.org_unit`](#admin-org-unit) `(id)`
- Khóa ngoại `org_unit_parent_id_fkey`: `(parent_id)` → [`admin.org_unit`](#admin-org-unit) `(id)`
- Ràng buộc `ck_org_unit_aggregator`: `(((aggregator_unit_id IS NULL) OR (aggregator_unit_id <> id)))`
- Ràng buộc `ck_org_unit_effective`: `(((effective_to IS NULL) OR (effective_to >= effective_from)))`
- Ràng buộc `ck_org_unit_level`: `(((unit_level IS NULL) OR ((unit_level) = ANY (ARRAY['CENTRAL', 'PROVINCE', 'WARD', 'DEPARTMENT', 'DISTRICT']))))`
- Ràng buộc `ck_org_unit_not_self_parent`: `(((parent_id IS NULL) OR (parent_id <> id)))`
- Ràng buộc `ck_org_unit_type`: `(((unit_type IS NULL) OR ((unit_type) = ANY (ARRAY['INTERNAL', 'EXTERNAL']))))`
- Ràng buộc `ck_org_unit_unit_scope`: `(((unit_scope IS NULL) OR ((unit_scope) = ANY ((ARRAY['CENTRAL', 'LOCAL'])))))`
- Chỉ mục `ix_org_unit_center`: `(center_code)`
- Chỉ mục `ix_org_unit_dong_bo`: `(COALESCE(updated_at, created_at), id)`
- Chỉ mục `ix_org_unit_org_type`: `(org_type)`
- Chỉ mục `ix_org_unit_parent`: `(parent_id)`
- Chỉ mục `ixf_org_unit_aggregator_unit_id`: `(aggregator_unit_id)`

<a id="admin-org-unit-change"></a>

##### `admin.org_unit_change`

Quyết định biến động tổ chức: sáp nhập, chia tách, giải thể, đổi tên. Append-only.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `change_type` | varchar(20) | x |  | THANH_LAP \| SAP_NHAP \| CHIA_TACH \| GIAI_THE \| DOI_TEN. Giá trị enum đã nằm trong CSDL. |
| 3 | `decision_no` | varchar(100) |  |  | Số quyết định hành chính. Biến động tổ chức luôn có căn cứ pháp lý, không phải thao tác tùy ý. |
| 4 | `decision_date` | date |  |  | Ngày ký quyết định. |
| 5 | `effective_date` | date | x |  | Ngày biến động có hiệu lực - khác ngày ký. |
| 6 | `note` | text |  |  | Ghi chú về biến động. |
| 7 | `issuing_agency` | varchar(255) |  |  | Cơ quan ban hành quyết định biến động (Chính phủ, Bộ Tư pháp, UBND tỉnh...) |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_org_unit_change_type`: `(((change_type) = ANY (ARRAY['MERGE', 'SPLIT', 'DISSOLVE', 'RENAME'])))`

<a id="admin-org-unit-succession"></a>

##### `admin.org_unit_succession`

Ánh xạ đơn vị cũ -> đơn vị kế thừa. Khóa ba cột nên chịu được cả sáp nhập (nhiều->một) lẫn chia tách (một->nhiều).

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `change_id` | uuid | x |  | Biến động đơn vị sinh ra dòng kế thừa này. |
| 3 | `from_unit_id` | uuid | x |  | Đơn vị CŨ mà đơn vị mới kế thừa hồ sơ từ đó. |
| 4 | `to_unit_id` | uuid |  |  | NULL khi giải thể mà không có đơn vị nào kế thừa. |

- Khóa chính: `(id)`
- Khóa ngoại `org_unit_succession_change_id_fkey`: `(change_id)` → [`admin.org_unit_change`](#admin-org-unit-change) `(id)`
- Khóa ngoại `org_unit_succession_from_unit_id_fkey`: `(from_unit_id)` → [`admin.org_unit`](#admin-org-unit) `(id)`
- Khóa ngoại `org_unit_succession_to_unit_id_fkey`: `(to_unit_id)` → [`admin.org_unit`](#admin-org-unit) `(id)`
- Ràng buộc `ck_org_unit_succession_khac_nhau`: `(((to_unit_id IS NULL) OR (to_unit_id <> from_unit_id)))`
- Chỉ mục `ix_org_unit_succession_from`: `(from_unit_id)`
- Chỉ mục `ix_org_unit_succession_to`: `(to_unit_id)`
- Chỉ mục `ixf_org_unit_succession_change_id`: `(change_id)`
- Chỉ mục duy nhất `uq_org_unit_succession_co_ke_thua`: `((CASE WHEN (to_unit_id IS NOT NULL) THEN change_id END), (CASE WHEN (to_unit_id IS NOT NULL) THEN from_unit_id END), (CASE WHEN (to_unit_id IS NOT NULL) THEN to_unit_id END))`
- Chỉ mục duy nhất `uq_org_unit_succession_giai_the`: `((CASE WHEN (to_unit_id IS NULL) THEN change_id END), (CASE WHEN (to_unit_id IS NULL) THEN from_unit_id END))`

<a id="admin-org-unit-report-role"></a>

##### `admin.org_unit_report_role`

Bảng NỐI: vai trò báo cáo BTNN [DM_46] của một đơn vị. Một đơn vị mang được nhiều vai trò cùng lúc. UC604.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `unit_id` 🔑 | uuid | x |  | Đơn vị mang vai trò báo cáo. |
| 2 | `role_code` 🔑 | varchar(50) | x |  | [DM_46] Vai trò báo cáo BTNN của đơn vị. |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(unit_id, role_code)`
- Khóa ngoại `org_unit_report_role_unit_id_fkey`: `(unit_id)` → [`admin.org_unit`](#admin-org-unit) `(id)` ON DELETE CASCADE

<a id="admin-org-unit-proxy"></a>

##### `admin.org_unit_proxy`

unit_id được proxy_unit_id lập báo cáo thay. UC604.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `unit_id` 🔑 | uuid | x |  | Đơn vị ĐƯỢC lập báo cáo thay. |
| 2 | `proxy_unit_id` 🔑 | uuid | x |  | Đơn vị lập báo cáo THAY cho unit_id. |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(unit_id, proxy_unit_id)`
- Khóa ngoại `org_unit_proxy_proxy_unit_id_fkey`: `(proxy_unit_id)` → [`admin.org_unit`](#admin-org-unit) `(id)` ON DELETE CASCADE
- Khóa ngoại `org_unit_proxy_unit_id_fkey`: `(unit_id)` → [`admin.org_unit`](#admin-org-unit) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_org_unit_proxy_khac_nhau`: `((proxy_unit_id <> unit_id))`
- Chỉ mục `ixf_org_unit_proxy_proxy_unit_id`: `(proxy_unit_id)`

#### 3.4.5. Quản lý nhóm người dùng - `QTHT_NHOM_ND`

| Bảng | Mô tả |
|---|---|
| [`admin.user_group`](#admin-user-group) | Nhóm người dùng - cách gán vai trò hàng loạt. UC603. |
| [`admin.user_group_role`](#admin-user-group-role) | Bảng NỐI: nhóm người dùng mang những vai trò nào - cách gán vai trò hàng loạt. UC603. |
| [`admin.account_group`](#admin-account-group) | Bảng NỐI: tài khoản thuộc nhóm nào. Bảng nhóm là admin.user_group. |

<a id="admin-user-group"></a>

##### `admin.user_group`

Nhóm người dùng - cách gán vai trò hàng loạt. UC603.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `code` | varchar(50) | x |  | Mã nhóm. Là dữ liệu, không đổi. |
| 3 | `name` | varchar(255) | x |  | Tên nhóm hiện trên màn quản trị. |
| 4 | `account_type` | varchar(20) | x |  | STAFF (cán bộ) \| CUSTOMER (khách hàng). Ngăn gán nhóm của cán bộ cho tài khoản khách hàng. |
| 5 | `description` | varchar(1000) |  |  | Mô tả nhóm dành cho đối tượng nào. |
| 6 | `is_active` | boolean | x | true | Còn hiệu lực hay không. Khác is_deleted: bản ghi tắt vẫn hiện trong danh sách quản trị, chỉ không dùng được ở nghiệp vụ. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `user_group_code_key`: `(code)`
- Ràng buộc `ck_user_group_account_type`: `(((account_type) = ANY ((ARRAY['STAFF', 'CUSTOMER']))))`

<a id="admin-user-group-role"></a>

##### `admin.user_group_role`

Bảng NỐI: nhóm người dùng mang những vai trò nào - cách gán vai trò hàng loạt. UC603.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `group_id` 🔑 | uuid | x |  | Nhóm người dùng. |
| 2 | `role_id` 🔑 | uuid | x |  | Vai trò cả nhóm được mang. |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(group_id, role_id)`
- Khóa ngoại `user_group_role_group_id_fkey`: `(group_id)` → [`admin.user_group`](#admin-user-group) `(id)` ON DELETE CASCADE
- Khóa ngoại `user_group_role_role_id_fkey`: `(role_id)` → [`admin.role`](#admin-role) `(id)` ON DELETE CASCADE
- Chỉ mục `ixf_user_group_role_role_id`: `(role_id)`

<a id="admin-account-group"></a>

##### `admin.account_group`

Bảng NỐI: tài khoản thuộc nhóm nào. Bảng nhóm là admin.user_group.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `account_id` 🔑 | uuid | x |  | Tài khoản được gán vào nhóm. |
| 2 | `group_id` 🔑 | uuid | x |  | Nhóm (admin.user_group) tài khoản thuộc về. |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(account_id, group_id)`
- Khóa ngoại `account_group_account_id_fkey`: `(account_id)` → [`admin.account`](#admin-account) `(id)` ON DELETE CASCADE
- Khóa ngoại `account_group_group_id_fkey`: `(group_id)` → [`admin.user_group`](#admin-user-group) `(id)` ON DELETE CASCADE
- Chỉ mục `ix_account_group_created`: `(group_id, created_at DESC)`
- Chỉ mục `ix_account_group_group`: `(group_id)`

#### 3.4.6. Quản lý tài khoản cán bộ - `QTHT_TK_CAN_BO`

admin.account chứa cả tài khoản cán bộ lẫn khách hàng (cột subsystem).

| Bảng | Mô tả |
|---|---|
| [`admin.account`](#admin-account) | Tài khoản đăng nhập - cả cán bộ (subsystem ADMIN) lẫn khách hàng (PORTAL/MOBILE). Một người dùng Keycloak có thể có nhiều dòng ở đây, mỗi phân hệ một dòng, trùng external_id. |

<a id="admin-account"></a>

##### `admin.account`

Tài khoản đăng nhập - cả cán bộ (subsystem ADMIN) lẫn khách hàng (PORTAL/MOBILE). Một người dùng Keycloak có thể có nhiều dòng ở đây, mỗi phân hệ một dòng, trùng external_id.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `external_id` | varchar(100) | x |  | Claim sub của Keycloak. Realm bpbd-public và bpbd-internal cấp sub khác nhau nên phải kèm subsystem trong khóa duy nhất |
| 3 | `subsystem` | varchar(20) | x |  | Phân hệ tài khoản dùng được: ADMIN \| PORTAL \| MOBILE. Cùng một người Keycloak có thể có nhiều dòng, mỗi phân hệ một dòng. |
| 4 | `username` | varchar(100) | x |  | Tên đăng nhập, lấy từ claim preferred_username của Keycloak. |
| 5 | `full_name` | varchar(255) |  |  | Họ tên hiển thị. |
| 6 | `email` | varchar(255) |  |  | Email liên hệ. |
| 7 | `org_unit_id` | uuid |  |  | Đơn vị công tác - với tài khoản cán bộ. |
| 8 | `center_code` | varchar(20) |  |  | Trung tâm đăng ký [DM_08] - dùng cho data scope, cán bộ chỉ xử lý hồ sơ đơn vị mình |
| 9 | `account_type` | varchar(20) | x | 'CUSTOMER' | STAFF = cán bộ (kể cả cán bộ đơn vị ngoài ngành) \| CUSTOMER = khách hàng. Suy từ subsystem: phân hệ ADMIN là STAFF, còn lại là CUSTOMER; không ghi trực tiếp. |
| 10 | `status` | varchar(20) | x | 'ACTIVE' | ACTIVE \| LOCKED (khóa tạm) \| CLOSED (đóng vĩnh viễn). |
| 11 | `is_active` | boolean GENERATED ALWAYS AS (((status) = 'ACTIVE')) STORED |  |  | Cột SINH từ status - không ghi trực tiếp được. |
| 12 | `phone` | varchar(20) |  |  | Số điện thoại. |
| 13 | `department_id` | uuid |  |  | Phòng ban trong đơn vị. |
| 14 | `position_code` | varchar(50) |  |  | [DM_58] Chức vụ của cán bộ (theo Loại cơ quan của đơn vị công tác). |
| 15 | `note` | varchar(500) |  |  | Ghi chú của quản trị viên. |
| 16 | `account_code` | varchar(50) |  |  | Mã hiển thị: CB=cán bộ, CQ=cơ quan ngoài ngành, KH=khách hàng. NULL với tài khoản phụ. |
| 17 | `mfa_method` | varchar(20) |  |  | Xác thực 2 lớp riêng của tài khoản: OTP_EMAIL / TOTP / NONE (tắt); NULL = theo cấu hình UC562 của nhóm |
| 18 | `initial_image_file_id` | uuid |  |  | Ảnh chữ ký nháy của cán bộ (admin.file_object.id, PNG/JPG nền trong suốt) - đóng vào văn bản trình ở cấp phê duyệt không ký số; trống là chưa tải ảnh |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_account_external`: `(external_id, subsystem)`
- Khóa ngoại `account_department_id_fkey`: `(department_id)` → [`admin.org_unit`](#admin-org-unit) `(id)`
- Khóa ngoại `fk_account_org_unit`: `(org_unit_id)` → [`admin.org_unit`](#admin-org-unit) `(id)`
- Ràng buộc `ck_account_account_type`: `(((account_type) = ANY ((ARRAY['STAFF', 'CUSTOMER']))))`
- Ràng buộc `ck_account_mfa_method`: `(((mfa_method IS NULL) OR ((mfa_method) = ANY (ARRAY['OTP_EMAIL', 'TOTP', 'NONE']))))`
- Ràng buộc `ck_account_status`: `(((status) = ANY (ARRAY['ACTIVE', 'LOCKED', 'CLOSED'])))`
- Ràng buộc `ck_account_subsystem`: `(((subsystem) = ANY (ARRAY['PORTAL', 'MOBILE', 'ADMIN'])))`
- Chỉ mục `ix_account_external`: `(external_id)`
- Chỉ mục `ix_account_org_unit`: `(org_unit_id)`
- Chỉ mục `ixf_account_department_id`: `(department_id)`
- Chỉ mục duy nhất `uq_account_code`: `((CASE WHEN ((account_code IS NOT NULL) AND (NOT is_deleted)) THEN account_code END))`
- Chỉ mục duy nhất `uq_account_email_hieu_luc`: `((CASE WHEN ((email IS NOT NULL) AND ((status) <> 'CLOSED') AND (is_deleted = false)) THEN lower((email)) END))`
- Chỉ mục duy nhất `uq_account_phone_hieu_luc`: `((CASE WHEN ((phone IS NOT NULL) AND ((status) <> 'CLOSED') AND (is_deleted = false)) THEN phone END))`

#### 3.4.7. Quản lý tài khoản khách hàng - `QTHT_TK_KHACH_HANG`

Cổng khách hàng: KH_TK_TRUC_THUOC (tài khoản con trực thuộc).

| Bảng | Mô tả |
|---|---|
| [`admin.customer`](#admin-customer) | Hồ sơ khách hàng cá nhân/tổ chức. 1-1 với admin.account. |
| [`admin.customer_attachment`](#admin-customer-attachment) | Bảng NỐI: tệp đính kèm hồ sơ khách hàng. Tệp thật nằm ở admin.file_object. |

<a id="admin-customer"></a>

##### `admin.customer`

Hồ sơ khách hàng cá nhân/tổ chức. 1-1 với admin.account.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `account_id` | uuid | x |  | admin.account của khách. Một tài khoản đúng một hồ sơ khách hàng. |
| 3 | `parent_id` | uuid |  |  | Tài khoản phụ trực thuộc tổ chức. NULL = tài khoản chính. |
| 4 | `customer_type` | varchar(20) | x |  | Cá nhân hay tổ chức - quyết định nhóm cột nào có giá trị. |
| 5 | `auth_source` | varchar(20) | x | 'INTERNAL' | INTERNAL \| VNEID \| BOTH. Quyết định trường nào cho sửa: dữ liệu từ VNeID là chỉ đọc. |
| 6 | `classification` | varchar(20) | x | 'DOMESTIC' | Phân loại khách: thường xuyên hay không thường xuyên - ảnh hưởng cách thu phí. |
| 7 | `id_doc_type` | varchar(50) |  |  | Loại giấy tờ tùy thân của CÁ NHÂN (CCCD, hộ chiếu, thẻ cư trú...). |
| 8 | `id_doc_no` | varchar(255) |  |  | Số giấy tờ tùy thân của cá nhân. |
| 9 | `full_name` | varchar(255) |  |  | Họ tên cá nhân. Tổ chức để trống, dùng org_name. |
| 10 | `date_of_birth` | date |  |  | Ngày sinh cá nhân. |
| 11 | `gender` | varchar(10) |  |  | Giới tính cá nhân. |
| 12 | `nationality_code` | varchar(50) |  |  | Quốc tịch của cá nhân. |
| 13 | `org_type` | varchar(30) |  |  | Loại hình tổ chức (trong nước, nước ngoài, tổ chức khác). |
| 14 | `org_identifier` | varchar(255) |  |  | Số định danh tổ chức khi không có mã số thuế. |
| 15 | `tax_code` | varchar(255) |  |  | Mã số thuế của tổ chức. |
| 16 | `org_name` | varchar(255) |  |  | Tên tổ chức. Cá nhân để trống, dùng full_name. |
| 17 | `country_code` | varchar(50) |  |  | Quốc gia của tổ chức. |
| 18 | `rep_full_name` | varchar(255) |  |  | Họ tên người đại diện theo pháp luật của tổ chức. |
| 19 | `rep_doc_type` | varchar(50) |  |  | Loại giấy tờ của người đại diện. |
| 20 | `rep_doc_no` | varchar(50) |  |  | Số giấy tờ của người đại diện. |
| 21 | `province_code` | varchar(100) |  |  | Tỉnh/thành trong địa chỉ liên hệ. |
| 22 | `ward_code` | varchar(100) |  |  | Phường/xã trong địa chỉ liên hệ. |
| 23 | `address` | varchar(1000) |  |  | Địa chỉ chi tiết (số nhà, đường) - phần còn lại của địa chỉ, tối đa 1000 ký tự. |
| 24 | `default_center_code` | varchar(20) | x |  | [DM_08] Trung tâm đăng ký mặc định, dùng làm nơi thụ hưởng khoản phí. |
| 25 | `vneid_tech_id` | varchar(100) |  |  | Định danh VNeID trả về. Có rồi thì lần sau vào thẳng, không hỏi lại thông tin. |
| 26 | `department` | varchar(255) |  |  | Phòng ban của tài khoản phụ trong tổ chức chủ quản |
| 27 | `is_fee_exempt` | boolean | x | false | Đối tượng miễn phí: hồ sơ Đăng ký mới của tài khoản này (và tài khoản phụ trực thuộc) bỏ bước thanh toán, vào thẳng Chờ duyệt |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `customer_account_id_key`: `(account_id)`
- Khóa ngoại `customer_account_id_fkey`: `(account_id)` → [`admin.account`](#admin-account) `(id)` ON DELETE CASCADE
- Khóa ngoại `customer_parent_id_fkey`: `(parent_id)` → [`admin.customer`](#admin-customer) `(id)`
- Ràng buộc `ck_customer_auth`: `(((auth_source) = ANY (ARRAY['INTERNAL', 'VNEID', 'BOTH'])))`
- Ràng buộc `ck_customer_ca_nhan`: `((((customer_type) <> 'INDIVIDUAL') OR ((id_doc_type IS NOT NULL) AND (id_doc_no IS NOT NULL) AND (full_name IS NOT NULL))))`
- Ràng buộc `ck_customer_class`: `(((classification) = ANY (ARRAY['DOMESTIC', 'FOREIGN'])))`
- Ràng buộc `ck_customer_gender`: `(((gender IS NULL) OR ((gender) = ANY ((ARRAY['0', '1', '2'])))))`
- Ràng buộc `ck_customer_org_type`: `(((org_type IS NULL) OR ((org_type) = ANY (ARRAY['DOMESTIC', 'FOREIGN']))))`
- Ràng buộc `ck_customer_phu`: `(((parent_id IS NULL) OR ((customer_type) = 'INDIVIDUAL')))`
- Ràng buộc `ck_customer_to_chuc`: `((((customer_type) <> 'ORGANIZATION') OR ((org_name IS NOT NULL) AND (org_type IS NOT NULL))))`
- Ràng buộc `ck_customer_type`: `(((customer_type) = ANY (ARRAY['INDIVIDUAL', 'ORGANIZATION'])))`
- Chỉ mục `ix_customer_center`: `(default_center_code)`
- Chỉ mục `ix_customer_parent`: `(parent_id)`
- Chỉ mục duy nhất `uq_customer_giay_to`: `((CASE WHEN ((id_doc_no IS NOT NULL) AND (is_deleted = false)) THEN id_doc_type END), (CASE WHEN ((id_doc_no IS NOT NULL) AND (is_deleted = false)) THEN id_doc_no END))`
- Chỉ mục duy nhất `uq_customer_ma_to_chuc`: `((CASE WHEN ((org_identifier IS NOT NULL) AND (is_deleted = false)) THEN org_identifier END))`
- Chỉ mục duy nhất `uq_customer_vneid`: `((CASE WHEN ((vneid_tech_id IS NOT NULL) AND (is_deleted = false)) THEN vneid_tech_id END))`

<a id="admin-customer-attachment"></a>

##### `admin.customer_attachment`

Bảng NỐI: tệp đính kèm hồ sơ khách hàng. Tệp thật nằm ở admin.file_object.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `customer_id` | uuid | x |  | Hồ sơ khách hàng chứa tệp này. |
| 3 | `file_id` | uuid | x |  | Siêu dữ liệu tệp (tên, dung lượng, loại) đọc từ admin.file_object, không nhân bản ở đây. |
| 4 | `doc_name` | varchar(255) |  |  | Tên tài liệu do người nhập đặt; rỗng thì màn hình hiện tên tệp |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(id)`
- Khóa ngoại `customer_attachment_customer_id_fkey`: `(customer_id)` → [`admin.customer`](#admin-customer) `(id)` ON DELETE CASCADE
- Khóa ngoại `customer_attachment_file_id_fkey`: `(file_id)` → [`admin.file_object`](#admin-file-object) `(id)`
- Chỉ mục `ix_customer_attachment`: `(customer_id)`
- Chỉ mục `ixf_customer_attachment_file_id`: `(file_id)`

#### 3.4.8. Quản lý loại danh mục - `QTHT_LOAI_DANH_MUC`

| Bảng | Mô tả |
|---|---|
| [`admin.catalog_type`](#admin-catalog-type) | Loại danh mục dùng chung [DM_01]..[DM_53] |
| [`admin.catalog_value_source`](#admin-catalog-value-source) | Đăng ký các nguồn giá trị của loại danh mục (admin.catalog_type.value_source): khai tay hoặc chọn từ một bảng có sẵn (đơn vị, địa bàn...). Thêm nguồn mới = thêm một dòng bằng migration; KHÔNG có màn quản lý và không được khai từ giao diện, vì tên bảng/cột ở đây được ghép vào câu SQL đọc nguồn (mã nguồn kiểm tên hợp lệ và có thật trước khi dùng). |

<a id="admin-catalog-type"></a>

##### `admin.catalog_type`

Loại danh mục dùng chung [DM_01]..[DM_53]

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `code` | varchar(20) | x |  | Mã loại danh mục, ví dụ DM_37. Là dữ liệu, không đổi. |
| 3 | `name_vi` | varchar(255) | x |  | Tên tiếng Việt của loại danh mục. |
| 4 | `name_en` | varchar(255) |  |  | Tên tiếng Anh của loại danh mục. |
| 5 | `is_system` | boolean | x | false | TRUE = danh mục điều khiển luồng nghiệp vụ, không cho xóa giá trị |
| 6 | `sync_source` | varchar(50) |  |  | Nguồn đồng bộ tự động. TTDLQG = giá trị đồng bộ từ Trung tâm dữ liệu quốc gia, chỉ xem; NULL = khai tay. |
| 7 | `description` | varchar(2000) |  |  | Mô tả loại danh mục dùng vào việc gì. |
| 8 | `is_active` | boolean | x | true | Còn hiệu lực hay không. Khác is_deleted: bản ghi tắt vẫn hiện trong danh sách quản trị, chỉ không dùng được ở nghiệp vụ. |
| 9 | `unit_scoped` | boolean | x | false | TRUE = giá trị của loại này được phân quyền theo đơn vị (bảng admin.catalog_item_unit). FALSE = mọi người thấy mọi giá trị. |
| 10 | `depends_on_type_code` | varchar(50) |  |  | Mã loại danh mục cha mà giá trị của loại này phụ thuộc (bảng admin.catalog_item_dependency), ví dụ DM_58 (Chức vụ) phụ thuộc DM_57 (Loại cơ quan). NULL = không phụ thuộc, giá trị dùng cho mọi trường hợp. |
| 11 | `value_source` | varchar(20) | x | 'MANUAL' | Nguồn giá trị: mã trong admin.catalog_value_source. MANUAL = khai tay từng giá trị; nguồn khác = mỗi giá trị chọn một dòng ở bảng nguồn (admin.catalog_item.source_ref_id), mã giá trị = mã dòng nguồn. |
| 12 | `attribute_defs` | jsonb | x | '[]' | Định nghĩa thuộc tính bổ sung của giá trị trong loại, mảng JSON theo thứ tự hiển thị: [{"code": "useOnEform", "type": "BOOLEAN", "labelVi": "...", "labelEn": "...", "required": false, "defaultValue": false, "showInList": true, "options": [{"value": "A", "labelVi": "...", "labelEn": "..."}], "catalogTypeCode": "DM_xx"}]. type: TEXT, NUMBER, BOOLEAN, DATE, SELECT (options), CATALOG (catalogTypeCode) |
| 13 | `last_synced_at` | timestamptz |  |  | Thời điểm đồng bộ thành công gần nhất từ nguồn ngoài (TTDLQG). NULL khi chưa đồng bộ lần nào. |
| 14 | `sync_dataset` | varchar(50) |  |  | Mã định danh API TTDLQG mà loại này đồng bộ (danhmucquocgia, loaigiaytotuythan, danhmucgioitinh, LoaiTrangThai). NULL = không đồng bộ theo API danh mục (loại Địa bàn - Tỉnh/Thành phố, Phường/Xã - đồng bộ ở màn Địa bàn; khai tay thì NULL). Mỗi API tối đa MỘT loại chưa xóa. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `catalog_type_code_key`: `(code)`
- Khóa ngoại `fk_catalog_type_value_source`: `(value_source)` → [`admin.catalog_value_source`](#admin-catalog-value-source) `(code)`
- Ràng buộc `ck_catalog_type_sync_ds_src`: `(((sync_dataset IS NULL) OR ((sync_source) = 'TTDLQG')))`
- Chỉ mục `ix_catalog_type_dong_bo`: `(COALESCE(updated_at, created_at), id)`
- Chỉ mục duy nhất `uq_catalog_type_sync_dataset`: `((CASE WHEN (NOT is_deleted) THEN sync_dataset END))`

<a id="admin-catalog-value-source"></a>

##### `admin.catalog_value_source`

Đăng ký các nguồn giá trị của loại danh mục (admin.catalog_type.value_source): khai tay hoặc chọn từ một bảng có sẵn (đơn vị, địa bàn...). Thêm nguồn mới = thêm một dòng bằng migration; KHÔNG có màn quản lý và không được khai từ giao diện, vì tên bảng/cột ở đây được ghép vào câu SQL đọc nguồn (mã nguồn kiểm tên hợp lệ và có thật trước khi dùng).

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7. |
| 2 | `code` | varchar(20) | x |  | Mã nguồn (MANUAL, ORG_UNIT, ADMIN_UNIT...). Là dữ liệu: catalog_type.value_source trỏ tới đây, không đổi. |
| 3 | `name_vi` | varchar(100) | x |  | Nhãn tiếng Việt của lựa chọn Nguồn giá trị ở màn Loại danh mục. |
| 4 | `name_en` | varchar(100) |  |  | Nhãn tiếng Anh của lựa chọn Nguồn giá trị. |
| 5 | `description_vi` | varchar(500) |  |  | Dòng mô tả tiếng Việt hiện dưới ô Nguồn giá trị khi chọn nguồn này. |
| 6 | `description_en` | varchar(500) |  |  | Dòng mô tả tiếng Anh hiện dưới ô Nguồn giá trị khi chọn nguồn này. |
| 7 | `row_label_vi` | varchar(100) |  |  | Tên tiếng Việt của dòng nguồn được chọn làm giá trị (Đơn vị, Địa bàn...): nhãn ô chọn ở màn Giá trị danh mục và tên trường trong thông báo lỗi. NULL với nguồn khai tay. |
| 8 | `row_label_en` | varchar(100) |  |  | Tên tiếng Anh của dòng nguồn được chọn làm giá trị. NULL với nguồn khai tay. |
| 9 | `source_table` | varchar(100) |  |  | Bảng nguồn dạng schema.bang, schema thuộc admin/support/bpbd/btnn. NULL với nguồn khai tay (MANUAL). |
| 10 | `id_column` | varchar(50) |  |  | Cột khóa chính (uuid) của bảng nguồn: được lưu vào admin.catalog_item.source_ref_id. |
| 11 | `code_column` | varchar(50) |  |  | Cột mã của bảng nguồn: mã giá trị danh mục lấy theo cột này. |
| 12 | `name_column` | varchar(50) |  |  | Cột tên của bảng nguồn: tên mặc định của giá trị danh mục lấy theo cột này. |
| 13 | `parent_column` | varchar(50) |  |  | Cột khóa cha tự tham chiếu của bảng nguồn. NULL = danh sách phẳng (ô chọn có tìm kiếm); có giá trị = dạng cây (ô chọn nạp dần theo nhánh). |
| 14 | `deleted_column` | varchar(50) |  |  | Cột cờ xóa mềm (boolean) của bảng nguồn; dòng đã xóa không chọn được nhưng giá trị đã lưu vẫn đọc được. NULL nếu bảng nguồn không có xóa mềm. |
| 15 | `sort_order` | integer | x | 0 | Thứ tự hiện của lựa chọn Nguồn giá trị. |
| 16 | `is_active` | boolean | x | true | Còn dùng được không: nguồn tắt không hiện ở ô Nguồn giá trị và không gán được cho loại danh mục. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_catalog_value_source_code`: `(code)`
- Ràng buộc `ck_catalog_value_source_columns`: `(((source_table IS NULL) OR ((id_column IS NOT NULL) AND (code_column IS NOT NULL) AND (name_column IS NOT NULL))))`

#### 3.4.9. Quản lý danh mục - `QTHT_DANH_MUC`

| Bảng | Mô tả |
|---|---|
| [`admin.catalog_item`](#admin-catalog-item) | Giá trị của một loại danh mục (admin.catalog_type). Mã là DỮ LIỆU, đổi mã là hỏng mọi bản ghi đang trỏ tới. |
| [`admin.catalog_item_unit`](#admin-catalog-item-unit) | Đơn vị áp dụng của giá trị danh mục. Giá trị không có dòng nào ở đây thì mọi đơn vị đều thấy; chỉ có nghĩa khi loại danh mục bật unit_scoped. |
| [`admin.catalog_item_dependency`](#admin-catalog-item-dependency) | Giá trị cha mà một giá trị danh mục áp dụng cho. Giá trị không có dòng nào ở đây thì áp dụng cho mọi giá trị cha; chỉ có nghĩa khi loại danh mục khai depends_on_type_code. |

<a id="admin-catalog-item"></a>

##### `admin.catalog_item`

Giá trị của một loại danh mục (admin.catalog_type). Mã là DỮ LIỆU, đổi mã là hỏng mọi bản ghi đang trỏ tới.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `type_code` | varchar(20) | x |  | Loại danh mục chứa giá trị này (admin.catalog_type.code). |
| 3 | `code` | varchar(50) | x |  | Mã giá trị, ví dụ DM_37_01. Là DỮ LIỆU - đổi mã là hỏng mọi bản ghi đang trỏ tới. |
| 4 | `parent_id` | uuid |  |  | Cascading Tỉnh [DM_13] -> Phường/Xã [DM_15]. Cùng schema admin nên được đặt khóa ngoại. |
| 5 | `name_vi` | varchar(500) | x |  | Tên tiếng Việt hiển thị. |
| 6 | `name_en` | varchar(500) |  |  | Tên tiếng Anh hiển thị. |
| 7 | `sort_order` | integer |  |  | Thứ tự trong ô chọn. |
| 8 | `is_active` | boolean | x | true | Còn hiệu lực hay không. Khác is_deleted: bản ghi tắt vẫn hiện trong danh sách quản trị, chỉ không dùng được ở nghiệp vụ. |
| 9 | `short_name` | varchar(2000) |  |  | Viết tắt/Mô tả ngắn tiếng Việt, hiện trên bảng biểu và chứng từ |
| 10 | `short_name_en` | varchar(2000) |  |  | Viết tắt/Mô tả ngắn tiếng Anh |
| 11 | `description` | varchar(2000) |  |  | Ghi chú nội bộ cho người quản trị, KHÔNG hiện ra ngoài |
| 12 | `requires_copy_count` | boolean | x | false | Chỉ dùng cho [DM_04]: loại yêu cầu tính phí theo số lượng bản sao, màn tiếp nhận hiện ô Số lượng. |
| 13 | `source_ref_id` | uuid |  |  | Id dòng ở bảng nguồn (admin.catalog_value_source.source_table) làm giá trị, chỉ có ở loại danh mục có nguồn khác MANUAL. Không khóa ngoại vì bảng nguồn thay đổi theo loại. Một dòng nguồn chỉ làm giá trị một lần trong cùng loại (kiểm ở tầng ứng dụng). |
| 14 | `default_unit_id` | uuid |  |  | Cơ quan quản lý mặc định (admin.org_unit.id), chỉ có ở loại DM_56 Loại CSDL nguồn; không bắt buộc. Màn Thông tin từ các CSDL liên quan tự điền cơ quan này khi chọn giá trị. |
| 15 | `attributes` | jsonb | x | '{}' | Giá trị thuộc tính bổ sung theo định nghĩa của loại (catalog_type.attribute_defs): {"useOnEform": true}. DATE lưu yyyy-MM-dd; khóa không còn trong định nghĩa vẫn giữ nguyên, chỉ không đọc ra |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_catalog_item_type_code`: `(type_code, code)`
- Khóa ngoại `catalog_item_parent_id_fkey`: `(parent_id)` → [`admin.catalog_item`](#admin-catalog-item) `(id)`
- Khóa ngoại `catalog_item_type_code_fkey`: `(type_code)` → [`admin.catalog_type`](#admin-catalog-type) `(code)`
- Khóa ngoại `fk_catalog_item_default_unit`: `(default_unit_id)` → [`admin.org_unit`](#admin-org-unit) `(id)`
- Chỉ mục `ix_catalog_item_dong_bo`: `(COALESCE(updated_at, created_at), id)`
- Chỉ mục `ix_catalog_item_parent`: `(parent_id)`
- Chỉ mục `ix_catalog_item_type`: `(type_code)`
- Chỉ mục `ixf_catalog_item_default_unit_id`: `(default_unit_id)`
- Chỉ mục `ixf_catalog_item_source_ref_id`: `(source_ref_id)`

<a id="admin-catalog-item-unit"></a>

##### `admin.catalog_item_unit`

Đơn vị áp dụng của giá trị danh mục. Giá trị không có dòng nào ở đây thì mọi đơn vị đều thấy; chỉ có nghĩa khi loại danh mục bật unit_scoped.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `item_id` 🔑 | uuid | x |  | Giá trị danh mục (admin.catalog_item). |
| 2 | `unit_id` 🔑 | uuid | x |  | Đơn vị áp dụng: cán bộ thuộc chính đơn vị này hoặc đơn vị con, cháu của nó thấy giá trị. |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(item_id, unit_id)`
- Khóa ngoại `catalog_item_unit_item_id_fkey`: `(item_id)` → [`admin.catalog_item`](#admin-catalog-item) `(id)` ON DELETE CASCADE
- Khóa ngoại `catalog_item_unit_unit_id_fkey`: `(unit_id)` → [`admin.org_unit`](#admin-org-unit) `(id)` ON DELETE CASCADE
- Chỉ mục `ix_catalog_item_unit_unit_id`: `(unit_id)`

<a id="admin-catalog-item-dependency"></a>

##### `admin.catalog_item_dependency`

Giá trị cha mà một giá trị danh mục áp dụng cho. Giá trị không có dòng nào ở đây thì áp dụng cho mọi giá trị cha; chỉ có nghĩa khi loại danh mục khai depends_on_type_code.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `item_id` 🔑 | uuid | x |  | Giá trị danh mục phụ thuộc (admin.catalog_item). |
| 2 | `depends_on_item_id` 🔑 | uuid | x |  | Giá trị cha áp dụng (admin.catalog_item), thuộc loại danh mục depends_on_type_code của loại chứa giá trị phụ thuộc. |

- Cột kỹ thuật: `created_by`, `created_at`
- Khóa chính: `(item_id, depends_on_item_id)`
- Khóa ngoại `catalog_item_dependency_item_id_fkey`: `(item_id)` → [`admin.catalog_item`](#admin-catalog-item) `(id)` ON DELETE CASCADE
- Khóa ngoại `catalog_item_dependency_parent_fkey`: `(depends_on_item_id)` → [`admin.catalog_item`](#admin-catalog-item) `(id)` ON DELETE CASCADE
- Chỉ mục `ix_catalog_item_dep_parent`: `(depends_on_item_id)`

#### 3.4.10. Danh mục Địa bàn - `QTHT_DIA_BAN`

| Bảng | Mô tả |
|---|---|
| [`admin.admin_unit`](#admin-admin-unit) | Đơn vị hành chính (Tỉnh/Thành, Phường/Xã). KHÁC admin.org_unit là cơ quan của ngành. |
| [`admin.admin_unit_change`](#admin-admin-unit-change) | Biến động địa bàn hành chính: thành lập, sáp nhập, chia tách, giải thể, đổi tên - kèm số và ngày quyết định. |

<a id="admin-admin-unit"></a>

##### `admin.admin_unit`

Đơn vị hành chính (Tỉnh/Thành, Phường/Xã). KHÁC admin.org_unit là cơ quan của ngành.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `parent_id` | uuid |  |  | Địa bàn cấp trên. NULL với tỉnh/thành. |
| 3 | `code` | varchar(50) | x |  | Mã địa bàn theo danh mục hành chính nhà nước. |
| 4 | `name` | varchar(255) | x |  | Tên địa bàn. |
| 5 | `unit_level` | varchar(30) | x |  | Cấp: PROVINCE (tỉnh/thành) hoặc WARD (phường/xã). |
| 6 | `unit_type` | varchar(100) |  |  | Loại hình cụ thể: thành phố, tỉnh, phường, xã, thị trấn. |
| 7 | `established_date` | date | x | CURRENT_DATE | Ngày thành lập địa bàn. |
| 8 | `dissolved_date` | date |  |  | Ngày giải thể. Có giá trị nghĩa là địa bàn không còn dùng cho hồ sơ mới. |
| 9 | `arrangement_status` | varchar(30) | x | 'GIU_NGUYEN' | Tình trạng sắp xếp đơn vị hành chính - phục vụ đợt sáp nhập tỉnh/xã. |
| 10 | `legal_basis` | varchar(255) |  |  | Căn cứ pháp lý của việc thành lập hoặc sắp xếp. |
| 11 | `note` | varchar(500) |  |  | Ghi chú thêm. |
| 12 | `is_active` | boolean | x | true | Còn hiệu lực hay không. Khác is_deleted: bản ghi tắt vẫn hiện trong danh sách quản trị, chỉ không dùng được ở nghiệp vụ. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `admin_unit_parent_id_fkey`: `(parent_id)` → [`admin.admin_unit`](#admin-admin-unit) `(id)`
- Ràng buộc `ck_admin_unit_level`: `(((unit_level) = ANY (ARRAY['PROVINCE', 'WARD'])))`
- Ràng buộc `ck_admin_unit_ngay`: `(((dissolved_date IS NULL) OR (dissolved_date >= established_date)))`
- Chỉ mục `ix_admin_unit_cha`: `(parent_id)`
- Chỉ mục `ix_admin_unit_dong_bo`: `(COALESCE(updated_at, created_at), id)`
- Chỉ mục duy nhất `uq_admin_unit_ma`: `((CASE WHEN (NOT is_deleted) THEN code END))`

<a id="admin-admin-unit-change"></a>

##### `admin.admin_unit_change`

Biến động địa bàn hành chính: thành lập, sáp nhập, chia tách, giải thể, đổi tên - kèm số và ngày quyết định.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `source_unit_id` | uuid | x |  | Địa bàn NGUỒN - địa bàn bị sáp nhập, chia tách hay giải thể. |
| 3 | `target_unit_id` | uuid |  |  | Địa bàn ĐÍCH - nơi tiếp nhận. NULL với giải thể và đổi tên. |
| 4 | `change_type` | varchar(30) | x |  | THANH_LAP \| SAP_NHAP \| CHIA_TACH \| GIAI_THE \| DOI_TEN. Giá trị enum đã nằm trong CSDL, không đổi. |
| 5 | `decision_no` | varchar(100) | x |  | Số quyết định. Đóng vai "tên" của bản ghi khi ghi vết kiểm toán. |
| 6 | `issuing_agency` | varchar(100) |  |  | Cơ quan ban hành quyết định. |
| 7 | `decision_date` | date |  |  | Ngày ký quyết định. |
| 8 | `effective_date` | date |  |  | Ngày biến động có hiệu lực - khác ngày ký, hồ sơ tra theo mốc này. |
| 9 | `reason` | varchar(500) |  |  | Lý do biến động. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `admin_unit_change_source_unit_id_fkey`: `(source_unit_id)` → [`admin.admin_unit`](#admin-admin-unit) `(id)`
- Khóa ngoại `admin_unit_change_target_unit_id_fkey`: `(target_unit_id)` → [`admin.admin_unit`](#admin-admin-unit) `(id)`
- Ràng buộc `ck_admin_unit_change_dich`: `(((((change_type) = ANY (ARRAY['SAP_NHAP', 'CHIA_TACH'])) AND (target_unit_id IS NOT NULL)) OR ((change_type) <> ALL (ARRAY['SAP_NHAP', 'CHIA_TACH']))))`
- Ràng buộc `ck_admin_unit_change_loai`: `(((change_type) = ANY (ARRAY['THANH_LAP', 'SAP_NHAP', 'CHIA_TACH', 'GIAI_THE', 'DOI_TEN', 'DIEU_CHINH_DIA_GIOI'])))`
- Chỉ mục `ix_admin_unit_change_nguon`: `(source_unit_id)`
- Chỉ mục `ixf_admin_unit_change_target_unit_id`: `(target_unit_id)`

#### 3.4.11. Quản lý cấu hình - `QTHT_CAU_HINH`

| Bảng | Mô tả |
|---|---|
| [`admin.config`](#admin-config) | Tham số cấu hình hệ thống, 12 nhóm UC551-UC562. |
| [`admin.config_entry`](#admin-config-entry) | Hạng mục cấu hình UC551-UC562. Trường riêng của từng UC nằm ở payload. |

<a id="admin-config"></a>

##### `admin.config`

Tham số cấu hình hệ thống, 12 nhóm UC551-UC562.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `group_code` | varchar(30) | x |  | Nhóm cấu hình. Nhóm PROCESS đã TẮT, lịch tiến trình nay quản ở admin.config_entry (UC552). |
| 3 | `code` | varchar(100) | x |  | Mã tham số, duy nhất trong nhóm. |
| 4 | `name` | varchar(255) | x |  | Tên tham số hiện trên màn quản trị. |
| 5 | `value` | text |  |  | Giá trị tham số, lưu dạng chuỗi. |
| 6 | `attributes` | jsonb | x | '{}' | Trường riêng của từng nhóm. Ví dụ nhóm IP: {"action":"ALLOW"}. |
| 7 | `description` | varchar(500) |  |  | Giải thích tham số dùng vào việc gì. |
| 8 | `is_system` | boolean | x | false | TRUE = tham số cốt lõi, chỉ sửa giá trị, KHÔNG xóa được (trigger chặn). |
| 9 | `is_active` | boolean | x | true | Còn hiệu lực hay không. Khác is_deleted: bản ghi tắt vẫn hiện trong danh sách quản trị, chỉ không dùng được ở nghiệp vụ. |
| 10 | `sort_order` | integer | x | 0 | Thứ tự hiện trong nhóm. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_config_group_code`: `(group_code, code)`
- Ràng buộc `ck_config_group`: `(((group_code) = ANY (ARRAY['API', 'PROCESS', 'TIMEOUT', 'IP', 'CONTACT', 'SIGNER', 'SEAL', 'PAYMENT', 'FEE', 'INSPECT', 'PARAM', 'MFA'])))`
- Chỉ mục `ix_config_group`: `(group_code, sort_order)`

<a id="admin-config-entry"></a>

##### `admin.config_entry`

Hạng mục cấu hình UC551-UC562. Trường riêng của từng UC nằm ở payload.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `uc_code` | varchar(20) | x |  | Hạng mục cấu hình theo UC552, quyết định màn nào hiện tham số này. |
| 3 | `code` | varchar(50) | x |  | Mã cấu hình, ví dụ JOB_SAO_LUU. |
| 4 | `name` | varchar(255) | x |  | Tên cấu hình hiện trên màn quản trị. |
| 5 | `payload` | jsonb | x | '{}' | Trường riêng theo UC, khóa đặt theo tên trường ở FE. UC551: endpointUrl, authType, secretCipher (khóa bảo mật mã hóa AES-256-GCM, không bao giờ trả ra màn hình), secretHint (4 ký tự đầu và cuối để đối chiếu). |
| 6 | `description` | varchar(500) |  |  | Giải thích cấu hình dùng vào việc gì. |
| 7 | `is_active` | boolean | x | true | Còn hiệu lực hay không. Khác is_deleted: bản ghi tắt vẫn hiện trong danh sách quản trị, chỉ không dùng được ở nghiệp vụ. |
| 8 | `is_system` | boolean | x | false | Cấu hình lõi - trigger fn_config_khong_xoa_cot_loi chặn xóa. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_config_entry_uc`: `(((uc_code) ~ '^UC5[0-9]{2}$'))`
- Chỉ mục `ix_config_entry_uc`: `(uc_code)`
- Chỉ mục duy nhất `uq_config_entry_ma`: `((CASE WHEN (NOT is_deleted) THEN uc_code END), (CASE WHEN (NOT is_deleted) THEN code END))`

#### 3.4.12. Quản lý sổ văn bản - `QTHT_SO_VAN_BAN`

| Bảng | Mô tả |
|---|---|
| [`admin.doc_number_sequence`](#admin-doc-number-sequence) | Bộ đếm cấp số văn bản, phân vùng theo (cơ quan, loại văn bản, năm). Quy tắc B4. |

<a id="admin-doc-number-sequence"></a>

##### `admin.doc_number_sequence`

Bộ đếm cấp số văn bản, phân vùng theo (cơ quan, loại văn bản, năm). Quy tắc B4.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `org_code` | varchar(20) | x |  | Trung tâm đăng ký [DM_08] hoặc mã cơ quan. Mỗi cơ quan một dãy số riêng. |
| 3 | `doc_type` | varchar(30) | x |  | DOSSIER \| REGISTRATION \| RECEIPT... Không dùng CHECK: loại văn bản mới không nên phải sửa DDL. |
| 4 | `issue_year` | integer | x |  | Năm cấp số. Bộ đếm reset về 1 mỗi đầu năm. |
| 5 | `current_value` | bigint | x | 0 | Số đã cấp gần nhất. Số kế tiếp = current_value + 1, cấp qua admin.next_doc_number(). |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_doc_number_sequence`: `(org_code, doc_type, issue_year)`
- Ràng buộc `ck_doc_number_sequence_value`: `((current_value >= 0))`
- Ràng buộc `ck_doc_number_sequence_year`: `(((issue_year >= 2000) AND (issue_year <= 2999)))`

#### 3.4.13. Quản lý mẫu văn bản - `QTHT_MAU_VAN_BAN`

| Bảng | Mô tả |
|---|---|
| [`admin.document_template_version`](#admin-document-template-version) | Phiên bản mẫu văn bản Word (.docx) có biến ##Ten##; mỗi loại một phiên bản đang áp dụng. |

<a id="admin-document-template-version"></a>

##### `admin.document_template_version`

Phiên bản mẫu văn bản Word (.docx) có biến ##Ten##; mỗi loại một phiên bản đang áp dụng.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính UUID v7. |
| 2 | `kind` | varchar(30) | x |  | Loại văn bản đầu ra (DocumentKind): 4 loại Biện pháp bảo đảm (REFUSAL_NOTICE, CERT_NEW, CERT_CHANGE, INFO_PROVISION), 23 biểu mẫu BTNN (Mẫu 02-08, 18, 20-26, 32-39) và 4 biểu mẫu Báo cáo Công tác BTNN (WORK_REPORT_*: Mẫu 41, 42, 43/BTNN, Mẫu số 04 TT 08/2019); mã tiếng Anh theo nghĩa. |
| 3 | `version_no` | integer | x |  | Số phiên bản, tăng dần trong từng loại văn bản; khôi phục cũng tạo số mới. |
| 4 | `file_id` | uuid |  |  | Tệp DOCX trên MinIO (admin.file_object, nhánh quan-tri/mau-van-ban). NULL = mẫu dựng sẵn trong phần mềm. |
| 5 | `file_name` | varchar(255) | x |  | Tên tệp gốc người dùng tải lên, hoặc tên mẫu dựng sẵn. |
| 6 | `source` | varchar(20) | x |  | BUILT_IN = mẫu dựng sẵn; UPLOAD = tải lên; RESTORE = khôi phục từ phiên bản cũ. |
| 7 | `restored_from_version` | integer |  |  | Khôi phục từ phiên bản số mấy; NULL nếu không phải khôi phục. |
| 8 | `variables` | text |  |  | Các biến có trên mẫu, cách nhau dấu phẩy - để hiện danh sách mà không đọc tệp từ MinIO. |
| 9 | `note` | varchar(500) |  |  | Ghi chú của người tải lên/khôi phục về phiên bản này. |
| 10 | `is_current` | boolean | x | false | Phiên bản đang áp dụng khi sinh văn bản; mỗi loại đúng một dòng TRUE. |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_doc_tpl_version_no`: `(kind, version_no)`
- Khóa ngoại `document_template_version_file_id_fkey`: `(file_id)` → [`admin.file_object`](#admin-file-object) `(id)`
- Ràng buộc `ck_doc_tpl_version_file`: `((((source) <> 'UPLOAD') OR (file_id IS NOT NULL)))`
- Ràng buộc `ck_doc_tpl_version_kind`: `(((kind) = ANY ((ARRAY['REFUSAL_NOTICE', 'CERT_NEW', 'CERT_CHANGE', 'INFO_PROVISION', 'CLAIM_RECEIPT', 'CLAIM_SUPPLEMENT_NOTICE', 'CLAIM_ACCEPTANCE_NOTICE', 'CLAIM_HALT_NOTICE', 'CLAIM_APPOINTMENT_DECISION', 'ADVANCE_FUNDING_DECISION', 'EVIDENCE_REQUEST_NOTICE', 'COMPENSATION_DECISION', 'DECISION_CANCELLATION', 'DECISION_AMENDMENT', 'CLAIM_POSTPONEMENT_DECISION', 'CLAIM_RESUMPTION_DECISION', 'CLAIM_SUSPENSION_DECISION', 'CLAIM_TERMINATION_DECISION', 'HONOUR_RESTORATION_NOTICE', 'PAYMENT_NOTICE', 'REIMB_COUNCIL_DECISION', 'REIMB_COUNCIL_MINUTES', 'REIMB_RECOMMENDATION', 'REIMB_DECISION', 'REIMB_REDUCTION_DECISION', 'REIMB_EXEMPTION_DECISION', 'REIMB_TERMINATION_DECISION', 'WORK_REPORT_CASE_LIST', 'WORK_REPORT_ANNUAL', 'WORK_REPORT_COMPENSATION', 'WORK_REPORT_REIMBURSEMENT']))))`
- Ràng buộc `ck_doc_tpl_version_source`: `(((source) = ANY (ARRAY['BUILT_IN', 'UPLOAD', 'RESTORE'])))`
- Chỉ mục `ixf_document_template_version_file_id`: `(file_id)`
- Chỉ mục duy nhất `uq_doc_tpl_version_current`: `((CASE WHEN is_current THEN kind END))`

#### 3.4.14. Quản lý hàng đợi email - `QTHT_EMAIL`

admin.email_template là mẫu thư, không có màn quản lý riêng.

| Bảng | Mô tả |
|---|---|
| [`admin.email_queue`](#admin-email-queue) | Hàng đợi gửi email. Job nền gửi, không gửi trong luồng nghiệp vụ. |
| [`admin.email_template`](#admin-email-template) | Mẫu thư theo EmailType. Chỗ điền dạng {{ten}}, thay bằng TemplateFiller như mẫu văn bản. |

<a id="admin-email-queue"></a>

##### `admin.email_queue`

Hàng đợi gửi email. Job nền gửi, không gửi trong luồng nghiệp vụ.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `dossier_code` | varchar(50) |  |  | Mã hồ sơ hoặc mã yêu cầu sinh ra thư này - đường lần ngược về nghiệp vụ. |
| 3 | `to_email` | varchar(255) | x |  | Địa chỉ nhận. |
| 4 | `email_type` | varchar(50) | x |  | Loại thư: OTP \| BIEN_NHAN \| MAT_KHAU \| KET_QUA \| TU_CHOI \| MA_CSDL \| SUPPORT_RECEIPT. Cột VARCHAR không ràng buộc CHECK - thêm loại mới không cần migration. |
| 5 | `subject` | varchar(500) | x |  | Tiêu đề thư sau khi điền tham số. |
| 6 | `body` | text | x |  | Nội dung đã dựng sẵn. Dựng lúc xếp hàng chứ không lúc gửi: mẫu email đổi thì thư cũ vẫn giữ nội dung lúc phát sinh. |
| 7 | `status` | varchar(20) | x | 'QUEUED' | QUEUED chờ gửi \| SENDING đang gửi \| SENT đã gửi \| RETRY chờ gửi lại \| DLQ hỏng hẳn. |
| 8 | `retry_count` | integer | x | 0 | Số lần đã gửi lại. |
| 9 | `max_retry` | integer | x | 5 | Trần số lần gửi lại - chạm trần thì thư vào hàng đợi chết. |
| 10 | `last_sent_at` | timestamptz |  |  | Thời điểm thử gửi gần nhất. |
| 11 | `smtp_error` | varchar(1000) |  |  | Nguyên văn lỗi máy chủ mail trả về - không diễn giải lại, để còn tra đúng nguyên nhân. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_email_retry`: `(((retry_count >= 0) AND (retry_count <= max_retry)))`
- Ràng buộc `ck_email_status`: `(((status) = ANY (ARRAY['QUEUED', 'SENDING', 'SENT', 'RETRY', 'DLQ'])))`
- Chỉ mục `ix_email_cho_gui`: `(status, created_at)`
- Chỉ mục `ix_email_dossier`: `(dossier_code)`

<a id="admin-email-template"></a>

##### `admin.email_template`

Mẫu thư theo EmailType. Chỗ điền dạng {{ten}}, thay bằng TemplateFiller như mẫu văn bản.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `code` | varchar(50) | x |  | Mã mẫu, trùng tên hằng trong enum EmailType. |
| 3 | `name` | varchar(255) | x |  | Tên mẫu hiện trên màn quản trị. |
| 4 | `subject` | varchar(500) | x |  | Mẫu tiêu đề, tham số dạng {{ten}}. |
| 5 | `body` | text | x |  | Mẫu nội dung, tham số dạng {{ten}}. |
| 6 | `is_active` | boolean | x | true | Còn hiệu lực hay không. Khác is_deleted: bản ghi tắt vẫn hiện trong danh sách quản trị, chỉ không dùng được ở nghiệp vụ. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `email_template_code_key`: `(code)`

#### 3.4.15. Quản lý lịch làm việc - `QTHT_LICH_LAM_VIEC`

| Bảng | Mô tả |
|---|---|
| [`admin.work_calendar`](#admin-work-calendar) | Lịch làm việc theo năm - nguồn tính ngày hẹn trả kết quả (UC193). |
| [`admin.work_calendar_weekday`](#admin-work-calendar-weekday) | Giờ làm của bảy ngày trong tuần thuộc một lịch làm việc. Luôn đủ 7 dòng cho mỗi lịch, ngày nghỉ thì để trống giờ. |
| [`admin.work_calendar_day_off`](#admin-work-calendar-day-off) | Ngày nghỉ lễ và ngày làm bù của một lịch. MAKEUP biến ngày vốn nghỉ thành ngày làm việc. |

<a id="admin-work-calendar"></a>

##### `admin.work_calendar`

Lịch làm việc theo năm - nguồn tính ngày hẹn trả kết quả (UC193).

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `code` | varchar(50) | x |  | Mã lịch, ví dụ LLV-2026. |
| 3 | `name` | varchar(255) | x |  | Tên lịch làm việc. |
| 4 | `year` | integer | x |  | Năm áp dụng. Mỗi năm đúng một lịch - năm chưa khai thì lùi về luật thô thứ Hai-thứ Sáu. |
| 5 | `is_active` | boolean | x | true | Còn hiệu lực hay không. Khác is_deleted: bản ghi tắt vẫn hiện trong danh sách quản trị, chỉ không dùng được ở nghiệp vụ. |
| 6 | `description` | varchar(500) |  |  | Ghi chú về lịch. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_work_calendar_year`: `(((year >= 2000) AND (year <= 2200)))`
- Chỉ mục duy nhất `uq_work_calendar_code`: `((CASE WHEN (NOT is_deleted) THEN code END))`
- Chỉ mục duy nhất `uq_work_calendar_year`: `((CASE WHEN ((NOT is_deleted) AND is_active) THEN year END))`

<a id="admin-work-calendar-weekday"></a>

##### `admin.work_calendar_weekday`

Giờ làm của bảy ngày trong tuần thuộc một lịch làm việc. Luôn đủ 7 dòng cho mỗi lịch, ngày nghỉ thì để trống giờ.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `calendar_id` | uuid | x |  | Lịch làm việc chứa dòng này. |
| 3 | `day_of_week` | smallint | x |  | ISO: 1=Thứ Hai ... 7=Chủ nhật. Khớp EXTRACT(ISODOW) và java.time.DayOfWeek. |
| 4 | `is_working` | boolean | x | true | Thứ này có đi làm không. FALSE thì bốn cột giờ để trống. |
| 5 | `morning_from` | time without time zone |  |  | Giờ bắt đầu buổi sáng. |
| 6 | `morning_to` | time without time zone |  |  | Giờ kết thúc buổi sáng. |
| 7 | `afternoon_from` | time without time zone |  |  | Giờ bắt đầu buổi chiều. Để trống nghĩa là chỉ làm buổi sáng. |
| 8 | `afternoon_to` | time without time zone |  |  | Giờ tan làm - mốc quyết định hồ sơ nộp muộn tính sang ngày hôm sau. |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `work_calendar_weekday_calendar_id_fkey`: `(calendar_id)` → [`admin.work_calendar`](#admin-work-calendar) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_wc_weekday_afternoon`: `(((afternoon_from IS NULL) OR (afternoon_to > afternoon_from)))`
- Ràng buộc `ck_wc_weekday_dow`: `(((day_of_week >= 1) AND (day_of_week <= 7)))`
- Ràng buộc `ck_wc_weekday_morning`: `(((morning_from IS NULL) OR (morning_to > morning_from)))`
- Chỉ mục duy nhất `uq_wc_weekday`: `(calendar_id, day_of_week)`

<a id="admin-work-calendar-day-off"></a>

##### `admin.work_calendar_day_off`

Ngày nghỉ lễ và ngày làm bù của một lịch. MAKEUP biến ngày vốn nghỉ thành ngày làm việc.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `calendar_id` | uuid | x |  | Lịch làm việc chứa đợt nghỉ này. |
| 3 | `name` | varchar(255) | x |  | Tên đợt nghỉ, ví dụ "Nghỉ Tết Nguyên đán". |
| 4 | `kind` | varchar(20) | x |  | Nghỉ lễ hay đi làm bù - làm bù thì ngày đó VẪN tính là ngày làm việc. |
| 5 | `half` | varchar(20) | x | 'FULL' | Nghỉ cả ngày hay nửa ngày (sáng/chiều). |
| 6 | `from_date` | date | x |  | Ngày đầu của đợt nghỉ. |
| 7 | `to_date` | date | x |  | Ngày cuối của đợt nghỉ, tính cả ngày này. |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `work_calendar_day_off_calendar_id_fkey`: `(calendar_id)` → [`admin.work_calendar`](#admin-work-calendar) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_wc_day_off_half`: `(((half) = ANY (ARRAY['FULL', 'MORNING', 'AFTERNOON'])))`
- Ràng buộc `ck_wc_day_off_half_single`: `((((half) = 'FULL') OR (from_date = to_date)))`
- Ràng buộc `ck_wc_day_off_kind`: `(((kind) = ANY (ARRAY['HOLIDAY', 'MAKEUP'])))`
- Ràng buộc `ck_wc_day_off_range`: `((to_date >= from_date))`
- Chỉ mục `ix_wc_day_off_range`: `(calendar_id, from_date, to_date)`

#### 3.4.16. Quản lý sao lưu dữ liệu - `QTHT_SAO_LUU`

| Bảng | Mô tả |
|---|---|
| [`admin.backup_history`](#admin-backup-history) | Lịch sử sao lưu CSDL. PURGED = tệp đã bị dọn theo hạn giữ, dòng vẫn ở lại làm bằng chứng. |

<a id="admin-backup-history"></a>

##### `admin.backup_history`

Lịch sử sao lưu CSDL. PURGED = tệp đã bị dọn theo hạn giữ, dòng vẫn ở lại làm bằng chứng.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `started_at` | timestamptz | x |  | Thời điểm bắt đầu chạy pg_dump. |
| 3 | `finished_at` | timestamptz |  |  | Thời điểm kết thúc. NULL khi đang chạy dở hoặc tiến trình chết giữa chừng. |
| 4 | `trigger_type` | varchar(20) | x |  | Do lịch tự chạy hay do người bấm tay. |
| 5 | `status` | varchar(20) | x |  | Kết quả: đang chạy, thành công, thất bại. |
| 6 | `bucket` | varchar(100) |  |  | Bucket MinIO chứa tệp sao lưu - bucket riêng, tách khỏi tệp nghiệp vụ. |
| 7 | `object_key` | varchar(500) |  |  | Đường dẫn tệp trong bucket. NULL khi lần sao lưu đó hỏng. |
| 8 | `size_bytes` | bigint |  |  | Cỡ tệp sau khi nén gzip. |
| 9 | `checksum` | varchar(64) |  |  | SHA-256 của tệp - đối chiếu trước khi phục hồi để chắc tệp không hỏng. |
| 10 | `tool_version` | varchar(200) |  |  | Phiên bản pg_dump đã dùng. Phục hồi bằng phiên bản cũ hơn có thể không đọc được tệp. |
| 11 | `error_message` | text |  |  | Nguyên văn lỗi khi sao lưu hỏng. |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_backup_status`: `(((status) = ANY (ARRAY['RUNNING', 'SUCCESS', 'FAILED', 'PURGED'])))`
- Ràng buộc `ck_backup_trigger`: `(((trigger_type) = ANY (ARRAY['MANUAL', 'SCHEDULED'])))`
- Chỉ mục `ix_backup_history_started`: `(started_at DESC)`

#### 3.4.17. Lịch sử chạy tiến trình - `QTHT_LICH_SU_JOB`

admin.job_watermark là mốc đồng bộ / khóa chống chạy trùng của tiến trình, không hiện trên màn.

| Bảng | Mô tả |
|---|---|
| [`admin.job_run`](#admin-job-run) | Lịch sử chạy tiến trình nền - mỗi lượt một dòng. Dữ liệu chẩn đoán, dọn theo hạn lưu. |
| [`admin.job_watermark`](#admin-job-watermark) | Mốc đồng bộ và khoá chống chạy trùng của tiến trình nền. Khóa là mã tiến trình của UC552. |

<a id="admin-job-run"></a>

##### `admin.job_run`

Lịch sử chạy tiến trình nền - mỗi lượt một dòng. Dữ liệu chẩn đoán, dọn theo hạn lưu.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  |  |
| 2 | `process_code` | varchar(50) | x |  | Mã tiến trình, khớp admin.config_entry.code của hạng mục UC552. |
| 3 | `started_at` | timestamptz | x | now() |  |
| 4 | `finished_at` | timestamptz |  |  | NULL = đang chạy hoặc pod chết giữa chừng. Dòng RUNNING treo lâu là dấu hiệu pod bị giết. |
| 5 | `duration_ms` | bigint |  |  | Thời gian chạy, mili giây. |
| 6 | `status` | varchar(20) | x |  | RUNNING (đang chạy) \| SUCCESS \| FAILED. Pod nhường lượt không ghi dòng nào. |
| 7 | `pod_id` | varchar(255) | x |  | Định danh pod đã chạy. SKIPPED thì là pod đã NHƯỜNG, không phải pod đang chạy. |
| 8 | `message` | text |  |  | OK, hoặc câu lỗi ĐẦY ĐỦ khi FAILED - không cắt. |
| 9 | `trigger_source` | varchar(20) | x | 'SCHEDULE' | SCHEDULE = chạy theo lịch cron \| MANUAL = có người bấm "Chạy ngay". |
| 10 | `requested_by` | varchar(100) |  |  | admin.account.id của người bấm "Chạy ngay". NULL với lượt chạy theo lịch. |
| 11 | `params` | varchar(1000) |  |  | Tham số thực sự của lượt chạy, dạng "khóa=giá trị" cách nhau bởi dấu phẩy. Ví dụ tiến trình đồng bộ: tuNgay=..., denNgay=..., soPhutChongLan=10. |
| 12 | `trace_id` | varchar(32) |  |  | 32 ký tự hex như TraceIdFilter, để lần sang admin.audit_log và admin.external_call_log. |

- Khóa chính: `(id)`
- Ràng buộc `ck_job_run_status`: `(((status) = ANY (ARRAY['RUNNING', 'SUCCESS', 'FAILED'])))`
- Ràng buộc `ck_job_run_trigger_source`: `(((trigger_source) = ANY (ARRAY['SCHEDULE', 'MANUAL'])))`
- Chỉ mục `ix_job_run_thoi_diem`: `(started_at DESC)`
- Chỉ mục `ix_job_run_tien_trinh`: `(process_code, started_at DESC)`
- Chỉ mục `ix_job_run_trang_thai`: `(status, started_at DESC)`
- Chỉ mục `ix_job_run_truy_vet`: `(trace_id)`

<a id="admin-job-watermark"></a>

##### `admin.job_watermark`

Mốc đồng bộ và khoá chống chạy trùng của tiến trình nền. Khóa là mã tiến trình của UC552.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `process_code` 🔑 | varchar(50) | x |  | Mã tiến trình, khớp admin.config_entry.code (ví dụ JOB_NHAT_KY_DANG_NHAP). |
| 2 | `last_sync_at` | timestamptz |  |  | Đã đồng bộ tới đây. CHỈ tiến sau lượt chạy thành công. |
| 3 | `last_run_at` | timestamptz |  |  | Lượt chạy gần nhất kể cả hỏng - dùng để phát hiện job chết lặng. |
| 4 | `last_run_by` | varchar(255) |  |  | Định danh pod đã chạy lượt gần nhất (biến môi trường HOSTNAME trong Kubernetes). |
| 5 | `last_result` | varchar(500) |  |  | Kết quả lượt gần nhất: OK hoặc câu lỗi rút gọn. |
| 6 | `run_requested_at` | timestamptz |  |  | Thời điểm có người bấm "Chạy ngay". NULL = không có yêu cầu nào đang chờ. |
| 7 | `run_requested_by` | varchar(100) |  |  | admin.account.id của người bấm "Chạy ngay". |

- Cột kỹ thuật: `updated_at`
- Khóa chính: `(process_code)`
- Chỉ mục `ix_job_watermark_cho_chay`: `(run_requested_at)`

#### 3.4.18. Kết nối chia sẻ dữ liệu - `QTHT_KET_NOI`

| Bảng | Mô tả |
|---|---|
| [`admin.partner`](#admin-partner) | Đối tác kết nối cổng API (UC644-UC684): ai được gọi, gọi API nào, bao nhiêu lượt/phút, từ IP nào. |
| [`admin.partner_api`](#admin-partner-api) | API hệ thống mở cho đối tác gọi qua cổng api-integration (/api/share/v1). Mã nguồn quyết định API nào tồn tại (PartnerApiCatalog), bảng này quyết định API nào đang mở: API tắt hoặc không khai thì mọi đối tác gọi đều bị chặn (403 API_DISABLED). Mã ở đây là mã khai ở admin.partner.allowed_apis. |
| [`admin.partner_nonce`](#admin-partner-nonce) | Mã chống lặp X-Nonce đã dùng; dọn sau 10 phút vì X-Timestamp lệch quá 5 phút đã bị chặn. |
| [`admin.inbox`](#admin-inbox) | Hồ sơ đối tác gửi qua API (UC652-UC657), chờ cán bộ xác nhận tiếp nhận hoặc từ chối (UC676). |
| [`admin.inbox_file`](#admin-inbox-file) | Tệp đính kèm gói tin đối tác gửi (hồ sơ Yêu cầu bồi thường từ Dịch vụ công), lưu tạm trong CSDL vì cổng đối tác không ghi MinIO. Tiến trình JOB_NHAN_HO_SO_DVC chuyển sang kho tệp rồi xóa dòng; hồ sơ bị từ chối cũng xóa tệp tạm. |

<a id="admin-partner"></a>

##### `admin.partner`

Đối tác kết nối cổng API (UC644-UC684): ai được gọi, gọi API nào, bao nhiêu lượt/phút, từ IP nào.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `code` | varchar(50) | x |  | Mã đối tác, đối tác gửi trong header X-Partner-Code |
| 3 | `name` | varchar(255) | x |  | Tên đối tác |
| 4 | `partner_type` | varchar(30) | x |  | BANK (ngân hàng/TCTD) \| NATIONAL_PORTAL (Cổng DVCQG) \| STATE_AGENCY (cơ quan nhà nước) \| OTHER |
| 5 | `client_id` | varchar(100) |  |  | Client Keycloak (client_credentials) của đối tác; token phải mang đúng azp này |
| 6 | `allowed_apis` | varchar(4000) |  |  | Mã API được phép gọi, ngăn cách bằng dấu phẩy (UC652.., SHARE_AREA, SHARE_CATALOG_<mã loại>...); NULL = chưa cấp API nào |
| 7 | `rate_limit_per_minute` | integer | x | 60 | Số lượt gọi tối đa mỗi phút (mục 4.3.4.2 Kiểm soát lưu lượng) |
| 8 | `ip_whitelist` | varchar(1000) |  |  | IP/CIDR IPv4 được phép, phân cách dấu phẩy; trống = không giới hạn IP |
| 9 | `secret_cipher` | varchar(500) |  |  | Khóa bí mật HMAC-SHA256 đã mã hóa AES-GCM bằng INTEGRATION_SECRET_KEY; không bao giờ lưu bản rõ |
| 10 | `secret_hint` | varchar(10) |  |  | 4 ký tự đầu và 4 ký tự cuối của khóa bí mật (dạng abcd…wxyz) để đối chiếu với đối tác; khóa cấp trước 26/10/2026 chỉ có 4 ký tự cuối |
| 11 | `secret_issued_at` | timestamptz |  |  | Thời điểm cấp khóa bí mật gần nhất |
| 12 | `description` | varchar(500) |  |  | Ghi chú |
| 13 | `is_active` | boolean | x | true | Tắt thì mọi lượt gọi của đối tác bị từ chối |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_partner_code`: `(((code) ~ '^[A-Z0-9_]{2,50}$'))`
- Ràng buộc `ck_partner_rate_limit`: `(((rate_limit_per_minute >= 1) AND (rate_limit_per_minute <= 100000)))`
- Ràng buộc `ck_partner_type`: `(((partner_type) = ANY (ARRAY['BANK', 'NATIONAL_PORTAL', 'STATE_AGENCY', 'OTHER'])))`
- Chỉ mục duy nhất `uq_partner_client_id`: `((CASE WHEN ((NOT is_deleted) AND (client_id IS NOT NULL)) THEN client_id END))`
- Chỉ mục duy nhất `uq_partner_code`: `((CASE WHEN (NOT is_deleted) THEN code END))`

<a id="admin-partner-api"></a>

##### `admin.partner_api`

API hệ thống mở cho đối tác gọi qua cổng api-integration (/api/share/v1). Mã nguồn quyết định API nào tồn tại (PartnerApiCatalog), bảng này quyết định API nào đang mở: API tắt hoặc không khai thì mọi đối tác gọi đều bị chặn (403 API_DISABLED). Mã ở đây là mã khai ở admin.partner.allowed_apis.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7. |
| 2 | `code` | varchar(50) | x |  | Mã API (UC652..UC657, SHARE_CATALOG...), khóa nghiệp vụ; cổng đối tác kiểm theo mã này, không đổi sau khi tạo. |
| 3 | `name_vi` | varchar(255) | x |  | Tên tiếng Việt của API, hiện ở ô "API được phép gọi" của đối tác. |
| 4 | `name_en` | varchar(255) |  |  | Tên tiếng Anh của API. |
| 5 | `api_group` | varchar(20) | x |  | Nhóm API: RECEIVE = tiếp nhận hồ sơ, SHARE = chia sẻ dữ liệu tham chiếu. Do mã nguồn quyết định, chỉ đọc. |
| 6 | `http_method` | varchar(10) | x |  | Phương thức HTTP của mọi đường dẫn thuộc mã API (GET hoặc POST). Do mã nguồn quyết định, chỉ đọc. |
| 7 | `endpoint_paths` | varchar(1000) | x |  | Đường dẫn đầy đủ của mã API (một mã = một đường dẫn, một phương thức). Do mã nguồn quyết định, chỉ đọc. |
| 8 | `description` | varchar(4000) |  |  | Mô tả cho người quản trị và đối tác: dòng đầu là dòng yêu cầu mẫu (METHOD + đường dẫn + query), các dòng sau là giải thích tham số, header và thân JSON mẫu. |
| 9 | `sort_order` | integer | x | 0 | Thứ tự hiện ở danh sách và ô chọn API của đối tác. |
| 10 | `is_active` | boolean | x | true | API đang mở hay tắt: tắt thì cổng đối tác chặn mọi lượt gọi, không cấp mới cho đối tác được (đối tác đã được cấp vẫn giữ mã). |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_partner_api_code`: `(((code) ~ '^[A-Z0-9_]{2,50}$'))`
- Ràng buộc `ck_partner_api_group`: `(((api_group) = ANY ((ARRAY['RECEIVE', 'SHARE']))))`
- Ràng buộc `ck_partner_api_method`: `(((http_method) = ANY ((ARRAY['GET', 'POST']))))`
- Ràng buộc `ck_partner_api_sort`: `((sort_order >= 0))`
- Chỉ mục duy nhất `uq_partner_api_code`: `((CASE WHEN (NOT is_deleted) THEN code END))`

<a id="admin-partner-nonce"></a>

##### `admin.partner_nonce`

Mã chống lặp X-Nonce đã dùng; dọn sau 10 phút vì X-Timestamp lệch quá 5 phút đã bị chặn.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `partner_id` | uuid | x |  | Đối tác (admin.partner.id) |
| 3 | `nonce` | varchar(100) | x |  | Giá trị X-Nonce đối tác gửi |

- Cột kỹ thuật: `created_at`
- Khóa chính: `(id)`
- Duy nhất `uq_partner_nonce`: `(partner_id, nonce)`
- Khóa ngoại `partner_nonce_partner_id_fkey`: `(partner_id)` → [`admin.partner`](#admin-partner) `(id)`
- Chỉ mục `ix_partner_nonce_created_at`: `(created_at)`

<a id="admin-inbox"></a>

##### `admin.inbox`

Hồ sơ đối tác gửi qua API (UC652-UC657), chờ cán bộ xác nhận tiếp nhận hoặc từ chối (UC676).

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính |
| 2 | `receipt_no` | varchar(30) | x |  | Số tiếp nhận trả cho đối tác (API-yyyyMMdd-NNNNNN), dùng để tra trạng thái |
| 3 | `partner_id` | uuid | x |  | Đối tác gửi (admin.partner.id) |
| 4 | `api_code` | varchar(50) | x |  | API nhận: UC652 đăng ký mới, UC653 bản sao, UC654 thay đổi, UC655 xóa, UC656 xử lý tài sản, UC657 cung cấp thông tin, DVC_CLAIM_REQUEST hồ sơ Yêu cầu bồi thường từ Dịch vụ công, GQTTHC_CLAIM_REQUEST hồ sơ Yêu cầu bồi thường từ GQTTHC Bộ Tư pháp (cùng luồng chuyển vào màn Tiếp nhận; mã này quyết định kênh gửi kết quả) |
| 5 | `idempotency_key` | varchar(100) | x |  | Khóa chống trùng: X-Idempotency-Key, thiếu thì SHA-256 của thân gói tin |
| 6 | `payload` | jsonb | x |  | Thân gói tin đối tác gửi, nguyên văn JSON; riêng DVC_CLAIM_REQUEST là gói tin đã kiểm và chuẩn hóa, nội dung tệp thay bằng file_key trỏ tới admin.inbox_file. |
| 7 | `status` | varchar(20) | x | 'RECEIVED' | RECEIVED (chờ xử lý) \| ACCEPTED (đã tiếp nhận) \| REJECTED (từ chối) |
| 8 | `dossier_code` | varchar(50) |  |  | Mã hồ sơ trong hệ thống sau khi tiếp nhận (DVC_CLAIM_REQUEST: mã hồ sơ BT-yyyy-nnn ở màn Tiếp nhận) |
| 9 | `result_note` | varchar(1000) |  |  | Ghi chú xử lý / lý do từ chối, đối tác đọc được khi tra trạng thái |
| 10 | `trace_id` | varchar(64) |  |  | Mã truy vết X-Request-Id của lượt gửi, nối sang admin.api_log |
| 11 | `received_at` | timestamptz | x | now() | Thời điểm nhận gói tin |
| 12 | `processed_at` | timestamptz |  |  | Thời điểm cán bộ tiếp nhận/từ chối |
| 13 | `external_code` | varchar(100) |  |  | Mã hồ sơ bên đối tác (vd mã hồ sơ Dịch vụ công); cùng đối tác + API + mã này là một hồ sơ duy nhất, gửi lại thì trả kết quả cũ. NULL với API không có mã ngoài (UC652-UC657). |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `inbox_receipt_no_key`: `(receipt_no)`
- Duy nhất `uq_inbox_idempotency`: `(partner_id, idempotency_key)`
- Khóa ngoại `inbox_partner_id_fkey`: `(partner_id)` → [`admin.partner`](#admin-partner) `(id)`
- Ràng buộc `ck_inbox_api_code`: `(((api_code) = ANY ((ARRAY['UC652', 'UC653', 'UC654', 'UC655', 'UC656', 'UC657', 'DVC_CLAIM_REQUEST', 'GQTTHC_CLAIM_REQUEST']))))`
- Ràng buộc `ck_inbox_status`: `(((status) = ANY (ARRAY['RECEIVED', 'ACCEPTED', 'REJECTED'])))`
- Chỉ mục `ix_inbox_partner_status`: `(partner_id, status)`
- Chỉ mục `ix_inbox_received_at`: `(received_at)`
- Chỉ mục duy nhất `uq_inbox_external_code`: `((CASE WHEN (external_code IS NOT NULL) THEN partner_id END), (CASE WHEN (external_code IS NOT NULL) THEN api_code END), (CASE WHEN (external_code IS NOT NULL) THEN external_code END))`

<a id="admin-inbox-file"></a>

##### `admin.inbox_file`

Tệp đính kèm gói tin đối tác gửi (hồ sơ Yêu cầu bồi thường từ Dịch vụ công), lưu tạm trong CSDL vì cổng đối tác không ghi MinIO. Tiến trình JOB_NHAN_HO_SO_DVC chuyển sang kho tệp rồi xóa dòng; hồ sơ bị từ chối cũng xóa tệp tạm.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `inbox_id` | uuid | x |  | Hồ sơ đối tác gửi (admin.inbox.id); xóa hồ sơ thì xóa cả tệp tạm |
| 3 | `file_key` | varchar(50) | x |  | Khóa tệp trong gói tin đã chuẩn hóa (file_key), duy nhất trong một hồ sơ |
| 4 | `file_name` | varchar(255) | x |  | Tên tệp đối tác khai, đã bỏ phần đường dẫn |
| 5 | `content_type` | varchar(100) | x |  | MIME nhận dạng theo chữ ký byte của nội dung, không theo khai báo của đối tác |
| 6 | `size_bytes` | bigint | x |  | Dung lượng tệp (byte), tối đa 20MB |
| 7 | `content` | bytea | x |  | Nội dung tệp |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_inbox_file_key`: `(inbox_id, file_key)`
- Khóa ngoại `inbox_file_inbox_id_fkey`: `(inbox_id)` → [`admin.inbox`](#admin-inbox) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_inbox_file_size`: `((size_bytes > 0))`

#### 3.4.19. Quản lý lịch sử thay đổi - `QTHT_NHAT_KY`

Màn Quản lý nhật ký quản lý tài khoản (QTHT_LOG_TAI_KHOAN) là lát cắt của cùng bảng này.

| Bảng | Mô tả |
|---|---|
| [`admin.audit_log`](#admin-audit-log) | Nhật ký kiểm toán nghiệp vụ. Append-only, phân vùng theo tháng. Xem Mục 5.4 tài liệu thiết kế. |

<a id="admin-audit-log"></a>

##### `admin.audit_log`

Nhật ký kiểm toán nghiệp vụ. Append-only, phân vùng theo tháng. Xem Mục 5.4 tài liệu thiết kế.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `occurred_at` 🔑 | timestamp | x | timezone('UTC', now()) | Thời điểm thao tác. Bảng chia phân vùng theo THÁNG của cột này. |
| 3 | `account_id` | uuid |  |  | admin.account của người thực hiện. ID trần, không khóa ngoại vì bản ghi kiểm toán phải sống lâu hơn tài khoản. |
| 4 | `username` | varchar(100) |  |  | Ảnh chụp tên đăng nhập tại thời điểm đó. Tài khoản đổi tên hay bị xóa thì vết vẫn đọc được. |
| 5 | `ip_address` | varchar(45) |  |  | Địa chỉ IP, chuỗi tối đa 45 ký tự (đủ IPv6); định dạng do tầng ứng dụng kiểm (IpRules), không còn kiểu INET. |
| 6 | `subsystem` | varchar(20) | x |  | Nơi phát sinh: PORTAL \| ADMIN \| MOBILE \| EXTERNAL \| BATCH. Cần cột này để tách log theo service nếu sau này tách (quy tắc B6). |
| 7 | `entity_type` | varchar(50) |  |  | Bảng bị tác động, dạng schema.ten_bang. Màn hình tra nhãn tiếng Việt theo giá trị này. |
| 8 | `entity_id` | uuid |  |  | Khóa chính của bản ghi bị tác động. |
| 9 | `action` | varchar(30) | x |  | CREATE \| UPDATE \| DELETE \| WORKFLOW \| SIGN. Từ 2026-09-18 không ghi thao tác CHỈ ĐỌC nữa. |
| 10 | `old_value` | jsonb |  |  | Giá trị TRƯỚC khi đổi. NULL với hành động tạo mới. Chỉ chứa trường thực sự đổi, không chụp cả bản ghi. |
| 11 | `new_value` | jsonb |  |  | Giá trị SAU thay đổi, dạng JSON. UPDATE chỉ ghi trường thực sự đổi - CREATE chụp trọn bản ghi. |
| 12 | `trace_id` | varchar(32) |  |  | Mã truy vết của request sinh ra vết này, khớp %X{traceId} trong log ứng dụng và header X-Request-Id trả về cho client. |
| 13 | `status` | varchar(10) | x | 'SUCCESS' | SUCCESS = thao tác đã hoàn tất; FAILED = đã thử nhưng bị chặn hoặc lỗi |
| 14 | `error_code` | varchar(50) |  |  | Mã thông báo lỗi, chỉ có khi status = FAILED |
| 15 | `entity_label` | varchar(200) |  |  | Tên đọc được của đối tượng tại thời điểm thao tác: "Quản trị hệ thống (QTHT)", "bien-ban.pdf". Ảnh chụp, KHÔNG phải khóa ngoại - đối tượng đổi tên hay bị xóa thì vết vẫn đọc được. Rỗng ở các dòng ghi trước 2026-09-16. |

- Khóa chính: `(id, occurred_at)`
- Phân vùng: `PARTITION BY RANGE (occurred_at)`
- Ràng buộc `ck_audit_log_action`: `(((action) = ANY (ARRAY['CREATE', 'UPDATE', 'DELETE', 'VIEW', 'WORKFLOW', 'SIGN', 'EXPORT', 'LOGIN'])))`
- Ràng buộc `ck_audit_log_json`: `((((old_value IS NULL) OR (jsonb_typeof(old_value) = 'object')) AND ((new_value IS NULL) OR (jsonb_typeof(new_value) = 'object'))))`
- Ràng buộc `ck_audit_log_status`: `(((status) = ANY (ARRAY['SUCCESS', 'FAILED'])))`
- Ràng buộc `ck_audit_log_subsystem`: `(((subsystem) = ANY (ARRAY['PORTAL', 'ADMIN', 'MOBILE', 'EXTERNAL', 'BATCH'])))`
- Chỉ mục `ix_audit_log_account`: `(account_id, occurred_at DESC)`
- Chỉ mục `ix_audit_log_action`: `(action, occurred_at DESC)`
- Chỉ mục `ix_audit_log_entity`: `(entity_type, entity_id, occurred_at DESC)`
- Chỉ mục `ix_audit_log_that_bai`: `(occurred_at DESC)`
- Chỉ mục `ix_audit_log_trace`: `(trace_id, occurred_at)`

#### 3.4.20. Quản lý nhật ký hệ thống - `QTHT_LOG_API`

| Bảng | Mô tả |
|---|---|
| [`admin.api_log`](#admin-api-log) | Lời gọi API đến hệ thống. Append-only, phân vùng theo tháng. KHÔNG ghi thân request/response. |

<a id="admin-api-log"></a>

##### `admin.api_log`

Lời gọi API đến hệ thống. Append-only, phân vùng theo tháng. KHÔNG ghi thân request/response.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `occurred_at` 🔑 | timestamp | x | timezone('UTC', now()) | Thời điểm nhận request. Bảng chia phân vùng theo THÁNG của cột này. |
| 3 | `trace_id` | varchar(64) |  |  | Header X-Request-Id - nối dòng này với vết kiểm toán và nhật ký gọi ngoài của cùng request. |
| 4 | `subsystem` | varchar(20) | x |  | Cổng nhận request. Lượt bị chặn không có ngữ cảnh nên lấy mã đầu của app.security.subsystems. |
| 5 | `username` | varchar(100) |  |  | Người gọi. Trống với lượt bị chặn trước khi xác thực xong. |
| 6 | `account_id` | uuid |  |  | admin.account.id của người gọi. |
| 7 | `ip_address` | varchar(45) |  |  | Địa chỉ IP, chuỗi tối đa 45 ký tự (đủ IPv6); định dạng do tầng ứng dụng kiểm (IpRules), không còn kiểu INET. |
| 8 | `http_method` | varchar(10) | x |  | Phương thức HTTP. |
| 9 | `path` | varchar(500) | x |  | Đường dẫn được gọi. |
| 10 | `query_string` | varchar(1000) |  |  | Đã lọc bí mật. Vé SSE và token đi trong query string, ghi thô là lộ ngay trong nhật ký. |
| 11 | `status_code` | integer | x |  | Mã HTTP đã trả về. |
| 12 | `duration_ms` | bigint | x |  | Thời gian xử lý phía máy chủ. Cột này là lý do chính để đưa nhật ký xuống CSDL thay vì để ở tệp. |
| 13 | `response_size` | bigint |  |  | Cỡ phản hồi tính bằng byte. |
| 14 | `user_agent` | varchar(300) |  |  | Chuỗi User-Agent của trình duyệt hoặc máy khách. |
| 15 | `error_code` | varchar(50) |  |  | Mã lỗi nghiệp vụ khi request hỏng. |
| 16 | `request_body` | text |  |  | Thân request, đã che trường nhạy cảm và cắt theo trần. Rỗng khi tắt cấu hình, khi là multipart/nhị phân, hoặc khi request không có thân. |
| 17 | `response_body` | text |  |  | Thân phản hồi, cùng quy tắc che và cắt. Rỗng với tải tệp và luồng SSE. |
| 18 | `request_headers` | text |  |  | Header của request, dạng "Tên: giá trị" mỗi dòng. Authorization/Cookie đã thay bằng ***. |
| 19 | `response_headers` | text |  |  | Header của phản hồi, cùng quy tắc che. |

- Khóa chính: `(id, occurred_at)`
- Phân vùng: `PARTITION BY RANGE (occurred_at)`
- Ràng buộc `ck_api_log_subsystem`: `(((subsystem) = ANY (ARRAY['PORTAL', 'ADMIN', 'MOBILE', 'EXTERNAL', 'BATCH'])))`
- Chỉ mục `ix_api_log_account`: `(account_id, occurred_at DESC)`
- Chỉ mục `ix_api_log_loi`: `(occurred_at DESC)`
- Chỉ mục `ix_api_log_path`: `(path, occurred_at DESC)`
- Chỉ mục `ix_api_log_trace`: `(trace_id)`

#### 3.4.21. Nhật ký tích hợp hệ thống - `QTHT_LOG_NGOAI`

| Bảng | Mô tả |
|---|---|
| [`admin.external_call_log`](#admin-external-call-log) | Vết gọi ra hệ thống ngoài, kèm thân yêu cầu/phản hồi đã che trường nhạy cảm và cắt theo trần. Phân vùng theo tháng (called_at); dọn quá hạn bằng DROP phân vùng + DELETE phần giao mốc. |

<a id="admin-external-call-log"></a>

##### `admin.external_call_log`

Vết gọi ra hệ thống ngoài, kèm thân yêu cầu/phản hồi đã che trường nhạy cảm và cắt theo trần. Phân vùng theo tháng (called_at); dọn quá hạn bằng DROP phân vùng + DELETE phần giao mốc.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `called_at` 🔑 | timestamp | x | timezone('UTC', now()) | Thời điểm bắt đầu gọi. |
| 3 | `trace_id` | varchar(64) |  |  | Header X-Request-Id - nối dòng này với nhật ký truy cập và vết kiểm toán của cùng một request. |
| 4 | `system_code` | varchar(30) | x |  | Hệ thống bên ngoài được gọi. |
| 5 | `operation` | varchar(100) | x |  | Tên thao tác nghiệp vụ, ví dụ "push", "createUser". |
| 6 | `http_method` | varchar(10) |  |  | Phương thức HTTP, nếu lượt gọi đi qua HTTP. |
| 7 | `target` | varchar(500) |  |  | Đích của lượt gọi - đường dẫn hoặc tên tài nguyên. |
| 8 | `status` | varchar(10) | x |  | Kết quả lượt gọi: thành công hay hỏng. |
| 9 | `http_status` | integer |  |  | Mã trả về HTTP. |
| 10 | `duration_ms` | bigint | x |  | Thời gian chờ bên ngoài trả lời, tính bằng mili giây. |
| 11 | `error_message` | varchar(1000) |  |  | Thông điệp lỗi khi lượt gọi hỏng. |
| 12 | `called_by` | varchar(255) |  |  | Người dùng đứng sau lượt gọi này. |
| 13 | `request_body` | text |  |  | Thân gửi đi của lượt trao đổi CUỐI trong thao tác. Rỗng khi tắt cấu hình, khi lời gọi không đi qua HTTP, hoặc khi thân là nhị phân (tải tệp MinIO). |
| 14 | `response_body` | text |  |  | Thân nhận về của chính lượt trao đổi đó - luôn khớp cặp với request_body. |
| 15 | `request_headers` | text |  |  | Header gửi đi của lượt trao đổi CUỐI; Authorization/Cookie đã thay bằng ***. |
| 16 | `response_headers` | text |  |  | Header nhận về của chính lượt đó. |
| 17 | `request_url` | varchar(2000) |  |  | URL đầy đủ kèm query string, đã che bí mật bằng BodyRedactor.url(). |

- Khóa chính: `(id, called_at)`
- Phân vùng: `PARTITION BY RANGE (called_at)`
- Ràng buộc `ck_external_call_status`: `(((status) = ANY (ARRAY['SUCCESS', 'FAILED'])))`
- Chỉ mục `ix_external_call_failed`: `(system_code, called_at DESC)`
- Chỉ mục `ix_external_call_time`: `(called_at DESC)`
- Chỉ mục `ix_external_call_trace`: `(trace_id)`

#### 3.4.22. Nhật ký đồng bộ Dịch vụ công - `QTHT_DONG_BO_DVC`

Bản tin đồng bộ quá trình xử lý hồ sơ sang GQTTHC Bộ Tư pháp; dvc_result_file giữ tệp kết quả gửi base64; gqtthc_event là sự kiện GQTTHC gửi sang (bổ sung, hủy, tiến độ).

| Bảng | Mô tả |
|---|---|
| [`admin.dvc_sync_log`](#admin-dvc-sync-log) | Nhật ký đồng bộ: mỗi bản tin gửi kết quả xử lý hồ sơ Yêu cầu bồi thường về nơi đã gửi hồ sơ sang - kênh DVC (Dịch vụ công, 16 bước, ký HMAC) hoặc GQTTHC (Bộ Tư pháp, MaTrangThai). Màn Nhật ký đồng bộ Dịch vụ công đọc bảng này; lượt gửi chi tiết ở dvc_sync_attempt. |
| [`admin.dvc_sync_attempt`](#admin-dvc-sync-attempt) | Lịch sử các lần gửi của một bản tin (mỗi lần gửi một dòng): lần đầu, tự gửi lại, gửi lại thủ công. |
| [`admin.dvc_result_file`](#admin-dvc-result-file) | Bản chép tệp kết quả (PDF...) của bản tin gửi kết quả: kênh DVC phục vụ link tải qua cổng đối tác (API DVC_RESULT_FILE, cổng ở DMZ không đọc MinIO), kênh GQTTHC nhúng base64 vào TaiLieuXuLy. id là file_id của bản tin. |
| [`admin.gqtthc_event`](#admin-gqtthc-event) | Sự kiện GQTTHC Bộ Tư pháp gửi sang cho hồ sơ đã nhận: bổ sung hồ sơ, hủy hồ sơ, đồng bộ quá trình xử lý. Cổng đối tác chỉ ghi; tiến trình JOB_NHAN_HO_SO_DVC áp vào hồ sơ và lịch sử. |

<a id="admin-dvc-sync-log"></a>

##### `admin.dvc_sync_log`

Nhật ký đồng bộ: mỗi bản tin gửi kết quả xử lý hồ sơ Yêu cầu bồi thường về nơi đã gửi hồ sơ sang - kênh DVC (Dịch vụ công, 16 bước, ký HMAC) hoặc GQTTHC (Bộ Tư pháp, MaTrangThai). Màn Nhật ký đồng bộ Dịch vụ công đọc bảng này; lượt gửi chi tiết ở dvc_sync_attempt.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `transaction_id` | varchar(100) | x |  | Mã giao dịch nội bộ, duy nhất cho mỗi lần phát sinh kết quả; gửi lại giữ nguyên; kênh DVC cũng là X-Idempotency-Key |
| 3 | `dvc_dossier_code` | varchar(100) | x |  | Mã hồ sơ bên Dịch vụ công (dvc_dossier_code) hoặc bên GQTTHC (MaHoSo) |
| 4 | `receipt_no` | varchar(50) | x |  | Số tiếp nhận BTNN (admin.inbox.receipt_no) của hồ sơ nhận từ GQTTHC |
| 5 | `case_code` | varchar(50) | x |  | Mã vụ việc VVBT-yyyy-nnn |
| 6 | `dossier_code` | varchar(50) | x |  | Mã hồ sơ giải quyết BT-yyyy-nnn |
| 7 | `agency_unit_id` | uuid |  |  | Cơ quan giải quyết bồi thường của hồ sơ (admin.org_unit.id), dùng để giới hạn phạm vi dữ liệu |
| 8 | `agency_name` | varchar(255) |  |  | DonViXuLy: tên Cơ quan giải quyết lúc ghi bản tin |
| 9 | `step_code` | varchar(50) | x |  | Bước nghiệp vụ phát sinh bản tin (một trong 16 văn bản/bước của BTNN), ghép sang MaTrangThai ở process_status_code |
| 10 | `step_name` | varchar(255) | x |  | Tên văn bản / bước nghiệp vụ |
| 11 | `event_time` | timestamptz | x |  | ThoiDiemXuLy: thời điểm phát sinh kết quả; các bản tin cùng hồ sơ gửi theo thứ tự cột này |
| 12 | `doc_no` | varchar(100) |  |  | Số, ký hiệu văn bản; trống với Báo cáo xác minh, Biên bản thương lượng |
| 13 | `doc_date` | date |  |  | Ngày văn bản |
| 14 | `issued_time` | timestamptz |  |  | Thời điểm ban hành |
| 15 | `signing_method` | varchar(20) |  |  | Hình thức ký: KY_SO hoặc KY_NGOAI |
| 16 | `signer_name` | varchar(255) |  |  | Người ký |
| 17 | `signer_position` | varchar(255) |  |  | Chức vụ người ký |
| 18 | `file_id` | uuid |  |  | Tệp kết quả kèm theo (admin.dvc_result_file.id): kênh DVC gửi link, kênh GQTTHC gửi base64 ở TaiLieuXuLy; trống khi trạng thái GQTTHC không cần văn bản |
| 19 | `file_size` | bigint |  |  | Dung lượng tệp (byte); trống khi không có tệp |
| 20 | `mime_type` | varchar(100) |  |  | Định dạng tệp; trống khi không có tệp |
| 21 | `hash_algorithm` | varchar(20) |  | 'SHA-256' | Thuật toán băm, SHA-256; trống khi không có tệp |
| 22 | `hash_value` | varchar(128) |  |  | Mã băm hex của tệp; trống khi không có tệp |
| 23 | `payload` | text | x |  | Kênh DVC: thân bản tin theo docs/partner-api-dvc-result.md mục 4, KHÔNG gồm sent_at, gửi lại dùng đúng nội dung này. Kênh GQTTHC: ảnh chụp thân (nội dung tệp thay bằng kích thước), lượt gửi dựng lại thân từ các cột bất biến và tệp |
| 24 | `status` | varchar(20) | x | 'PENDING' | Trạng thái: PENDING chờ gửi lần đầu, RETRYING chờ gửi lại, SUCCESS đã gửi thành công (kênh DVC: kể cả duplicate; kênh GQTTHC: kể cả EXISTED), FAILED lỗi (cán bộ kiểm tra rồi Gửi lại) |
| 25 | `attempt_count` | integer | x | 0 | Tổng số lần gửi: lần đầu, tự gửi lại và gửi lại thủ công |
| 26 | `auto_retry_count` | integer | x | 0 | Số lần đã tự gửi lại kể từ lần gửi đầu hoặc lần gửi lại thủ công gần nhất (tối đa 5) |
| 27 | `next_retry_at` | timestamptz |  |  | Thời điểm gửi tiếp theo khi RETRYING; PENDING thì gửi ngay ở lượt gần nhất |
| 28 | `last_sent_at` | timestamptz |  |  | Thời điểm gửi gần nhất |
| 29 | `last_http_status` | integer |  |  | Mã HTTP của lần gửi gần nhất; trống khi quá thời gian chờ hoặc lỗi kết nối |
| 30 | `last_response_code` | varchar(100) |  |  | Mã phản hồi của lần gửi gần nhất (kênh DVC: code; kênh GQTTHC: ErrorCode, SUCCESS khi thành công); lỗi kết nối ghi TIMEOUT hoặc CONNECTION_ERROR |
| 31 | `last_message` | varchar(1000) |  |  | Thông báo lỗi của lần gửi gần nhất; trống khi thành công |
| 32 | `locked_until` | timestamptz |  |  | Khóa tạm khi một tiến trình đang gửi bản tin, chống hai nơi gửi cùng lúc |
| 33 | `process_status_code` | smallint |  |  | Kênh GQTTHC: MaTrangThai gửi GQTTHC (phụ lục 1 tài liệu API: 1 Mới đăng ký ... 10 Đã trả kết quả); trống ở kênh DVC |
| 34 | `process_status_name` | varchar(100) |  |  | Kênh GQTTHC: TenTrangThai gửi GQTTHC; trống ở kênh DVC |
| 35 | `process_note` | varchar(1000) |  |  | NoiDungXuLy gửi GQTTHC |
| 36 | `processor_name` | varchar(500) |  |  | Kênh GQTTHC: NguoiXuLy (người ký / người thực hiện bước); trống ở kênh DVC |
| 37 | `processor_title` | varchar(500) |  |  | ChucDanh của người xử lý |
| 38 | `unit_code` | varchar(50) |  |  | MaDonViXuLy: mã Cơ quan giải quyết (admin.org_unit.code) |
| 39 | `is_finished` | boolean | x | false | TraKetQua: bước kết thúc xử lý (Không được tiếp nhận, Đã xử lý xong, Đình chỉ, Dừng giải quyết, Đã trả kết quả) |
| 40 | `channel` | varchar(10) | x |  | Kênh gửi: DVC hoặc GQTTHC, theo nguồn hồ sơ ở admin.inbox.api_code; Gửi lại dùng đúng kênh của dòng |
| 41 | `case_status` | varchar(50) |  |  | Kênh DVC: mã trạng thái vụ việc gửi kèm (bộ mã Ket_noi_chia_se_Dich_vu_cong_BTNN.md mục 3.2); trống ở kênh GQTTHC |
| 42 | `case_status_name` | varchar(150) |  |  | Kênh DVC: tên trạng thái vụ việc gửi kèm; trống ở kênh GQTTHC |
| 43 | `file_url` | varchar(500) |  |  | Kênh DVC: link tải tệp kết quả qua cổng đối tác (API DVC_RESULT_FILE); trống ở kênh GQTTHC (tệp gửi base64) và ở dòng cũ không còn gửi được |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_dvc_sync_log_txn`: `(transaction_id)`
- Khóa ngoại `dvc_sync_log_file_id_fkey`: `(file_id)` → [`admin.dvc_result_file`](#admin-dvc-result-file) `(id)`
- Ràng buộc `ck_dsl_channel`: `(((channel) = ANY ((ARRAY['DVC', 'GQTTHC']))))`
- Ràng buộc `ck_dsl_channel_fields`: `(((((channel) = 'GQTTHC') AND (process_status_code IS NOT NULL) AND (process_status_name IS NOT NULL) AND (processor_name IS NOT NULL)) OR (((channel) = 'DVC') AND (case_status IS NOT NULL) AND (case_status_name IS NOT NULL))))`
- Ràng buộc `ck_dsl_counts`: `(((attempt_count >= 0) AND (auto_retry_count >= 0)))`
- Ràng buộc `ck_dsl_file_size`: `((file_size > 0))`
- Ràng buộc `ck_dsl_process_status`: `(((process_status_code >= 1) AND (process_status_code <= 10)))`
- Ràng buộc `ck_dsl_status`: `(((status) = ANY ((ARRAY['PENDING', 'RETRYING', 'SUCCESS', 'FAILED']))))`
- Chỉ mục `ix_dvc_sync_log_channel`: `(channel, status, next_retry_at)`
- Chỉ mục `ix_dvc_sync_log_claim`: `(dossier_code)`
- Chỉ mục `ix_dvc_sync_log_dossier`: `(dvc_dossier_code, event_time)`
- Chỉ mục `ix_dvc_sync_log_due`: `(status, next_retry_at)`
- Chỉ mục `ix_dvc_sync_log_file`: `(file_id)`
- Chỉ mục `ix_dvc_sync_log_sent`: `(last_sent_at DESC)`

<a id="admin-dvc-sync-attempt"></a>

##### `admin.dvc_sync_attempt`

Lịch sử các lần gửi của một bản tin (mỗi lần gửi một dòng): lần đầu, tự gửi lại, gửi lại thủ công.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `sync_log_id` | uuid | x |  | Bản tin (admin.dvc_sync_log.id) |
| 3 | `attempt_no` | integer | x |  | Lần gửi thứ mấy, từ 1 |
| 4 | `trigger_kind` | varchar(10) | x |  | Cách gửi: FIRST lần đầu, AUTO tự gửi lại, MANUAL cán bộ bấm Gửi lại |
| 5 | `sent_at` | timestamptz | x |  | Thời điểm gửi (cũng là sent_at trong thân bản tin) |
| 6 | `http_status` | integer |  |  | Mã HTTP DVC trả; trống khi quá thời gian chờ hoặc lỗi kết nối |
| 7 | `response_code` | varchar(100) |  |  | Mã phản hồi (kênh DVC: code; kênh GQTTHC: ErrorCode, SUCCESS khi thành công); lỗi kết nối ghi TIMEOUT hoặc CONNECTION_ERROR |
| 8 | `message` | varchar(1000) |  |  | Thông báo (message / ErrorMessage) của đối tác hoặc nguyên nhân lỗi |
| 9 | `result` | varchar(10) | x |  | Kết quả lần gửi: SUCCESS hoặc FAILED |
| 10 | `duration_ms` | bigint |  |  | Thời gian chờ phản hồi (ms) |
| 11 | `request_body` | text |  |  | Thân request đã gửi (JSON); kênh GQTTHC rút gọn nội dung tệp base64 thành kích thước |
| 12 | `response_body` | text |  |  | Thân response nhận về; trống khi không có phản hồi |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_dvc_sync_attempt_no`: `(sync_log_id, attempt_no)`
- Khóa ngoại `dvc_sync_attempt_log_id_fkey`: `(sync_log_id)` → [`admin.dvc_sync_log`](#admin-dvc-sync-log) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_dsa_attempt_no`: `((attempt_no >= 1))`
- Ràng buộc `ck_dsa_result`: `(((result) = ANY ((ARRAY['SUCCESS', 'FAILED']))))`
- Ràng buộc `ck_dsa_trigger_kind`: `(((trigger_kind) = ANY ((ARRAY['FIRST', 'AUTO', 'MANUAL']))))`

<a id="admin-dvc-result-file"></a>

##### `admin.dvc_result_file`

Bản chép tệp kết quả (PDF...) của bản tin gửi kết quả: kênh DVC phục vụ link tải qua cổng đối tác (API DVC_RESULT_FILE, cổng ở DMZ không đọc MinIO), kênh GQTTHC nhúng base64 vào TaiLieuXuLy. id là file_id của bản tin.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7; là file_id của bản tin (kênh DVC: file_id trong link tải) |
| 2 | `file_name` | varchar(255) | x |  | Tên tệp do hệ thống đặt, trả ở Content-Disposition khi DVC tải |
| 3 | `content_type` | varchar(100) | x |  | Định dạng tệp (application/pdf) |
| 4 | `size_bytes` | bigint | x |  | Dung lượng tệp (byte) |
| 5 | `hash_algorithm` | varchar(20) | x | 'SHA-256' | Thuật toán băm, SHA-256 |
| 6 | `hash_value` | varchar(128) | x |  | Mã băm hex chữ thường của nội dung, tính từ tệp lấy ở kho lưu trữ lúc ghi bản tin |
| 7 | `content` | bytea | x |  | Nội dung tệp |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_drf_size`: `((size_bytes > 0))`

<a id="admin-gqtthc-event"></a>

##### `admin.gqtthc_event`

Sự kiện GQTTHC Bộ Tư pháp gửi sang cho hồ sơ đã nhận: bổ sung hồ sơ, hủy hồ sơ, đồng bộ quá trình xử lý. Cổng đối tác chỉ ghi; tiến trình JOB_NHAN_HO_SO_DVC áp vào hồ sơ và lịch sử.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `inbox_id` | uuid | x |  | Hồ sơ nhận từ GQTTHC (admin.inbox.id) mà sự kiện thuộc về |
| 3 | `external_code` | varchar(100) | x |  | MaHoSo của GQTTHC |
| 4 | `event_kind` | varchar(20) | x |  | BOSUNGHOSO (công dân bổ sung hồ sơ), HUYHOSO (hủy hồ sơ), THONGTINXULY (đồng bộ quá trình xử lý từ GQTTHC) |
| 5 | `process_status_code` | smallint |  |  | MaTrangThai (1-10) của THONGTINXULY; trống với hai loại còn lại |
| 6 | `process_status_name` | varchar(100) |  |  | TenTrangThai của THONGTINXULY |
| 7 | `processor_name` | varchar(500) |  |  | NguoiXuLy của THONGTINXULY |
| 8 | `processor_title` | varchar(500) |  |  | ChucDanh của THONGTINXULY |
| 9 | `unit_name` | varchar(500) |  |  | DonViXuLy của THONGTINXULY |
| 10 | `process_note` | varchar(1000) |  |  | NoiDungXuLy của THONGTINXULY |
| 11 | `event_time` | timestamptz | x |  | ThoiDiemXuLy của THONGTINXULY; với BOSUNGHOSO/HUYHOSO là thời điểm nhận |
| 12 | `payload` | jsonb | x |  | Gói tin đã chuẩn hóa (nội dung tệp thay bằng khóa tệp tạm ở admin.inbox_file hoặc kích thước) |
| 13 | `status` | varchar(20) | x | 'PENDING' | PENDING chờ áp vào hồ sơ, DONE đã áp, IGNORED bỏ qua (hồ sơ đã bị từ chối) |
| 14 | `result_note` | varchar(1000) |  |  | Kết quả áp sự kiện / lý do bỏ qua |
| 15 | `trace_id` | varchar(64) |  |  | Mã truy vết X-Request-Id của lượt gọi, nối sang admin.api_log |
| 16 | `received_at` | timestamptz | x | now() | Thời điểm nhận |
| 17 | `processed_at` | timestamptz |  |  | Thời điểm áp vào hồ sơ |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `gqtthc_event_inbox_id_fkey`: `(inbox_id)` → [`admin.inbox`](#admin-inbox) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_gqe_event_kind`: `(((event_kind) = ANY ((ARRAY['BOSUNGHOSO', 'HUYHOSO', 'THONGTINXULY']))))`
- Ràng buộc `ck_gqe_process_status`: `(((process_status_code >= 1) AND (process_status_code <= 10)))`
- Ràng buộc `ck_gqe_status`: `(((status) = ANY ((ARRAY['PENDING', 'DONE', 'IGNORED']))))`
- Chỉ mục `ix_gqtthc_event_inbox`: `(inbox_id)`
- Chỉ mục `ix_gqtthc_event_pending`: `(status, received_at)`

#### 3.4.23. Quản lý nhật ký đăng nhập - `QTHT_LOG_DANG_NHAP`

| Bảng | Mô tả |
|---|---|
| [`admin.login_log`](#admin-login-log) | Nhật ký đăng nhập - WebAdmin-344. Bản sao sự kiện từ Keycloak, kéo về bởi JOB_NHAT_KY_DANG_NHAP. Phân vùng theo tháng (occurred_at); dọn quá hạn bằng DROP phân vùng + DELETE phần giao mốc. |

<a id="admin-login-log"></a>

##### `admin.login_log`

Nhật ký đăng nhập - WebAdmin-344. Bản sao sự kiện từ Keycloak, kéo về bởi JOB_NHAT_KY_DANG_NHAP. Phân vùng theo tháng (occurred_at); dọn quá hạn bằng DROP phân vùng + DELETE phần giao mốc.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính (UUID v7). |
| 2 | `occurred_at` 🔑 | timestamp | x |  | Thời điểm xảy ra sự kiện theo Keycloak; cột phân vùng. |
| 3 | `event_id` | varchar(64) | x |  | Mã sự kiện do Keycloak sinh; cùng occurred_at làm khóa chống trùng khi kéo chồng lấn. |
| 4 | `event_type` | varchar(50) | x |  | LOGIN \| LOGOUT. Đăng nhập hỏng vẫn là LOGIN, phân biệt bằng error_code (rỗng = thành công). |
| 5 | `realm` | varchar(100) |  |  | Realm Keycloak phát sinh sự kiện (cán bộ hoặc khách hàng). |
| 6 | `client_id` | varchar(255) |  |  | Client Keycloak mà người dùng đăng nhập vào. |
| 7 | `external_id` | varchar(64) |  |  | Trường sub của Keycloak. Không phải admin.account.id: một sub có thể ứng với nhiều tài khoản. |
| 8 | `username` | varchar(255) |  |  | Tên đăng nhập chép lại lúc kéo về (lần đăng nhập sai chỉ có tên gõ vào). |
| 9 | `ip_address` | varchar(45) |  |  | Địa chỉ IP của người đăng nhập. |
| 10 | `session_id` | varchar(64) |  |  | Mã phiên Keycloak. |
| 11 | `error_code` | varchar(100) |  |  | Lý do hỏng của lần đăng nhập sai, ví dụ invalid_user_credentials. |
| 12 | `detail` | jsonb |  |  | Phần details còn lại của sự kiện, giữ nguyên để truy sự cố. |

- Cột kỹ thuật: `created_at`
- Khóa chính: `(id, occurred_at)`
- Phân vùng: `PARTITION BY RANGE (occurred_at)`
- Chỉ mục `ix_login_log_loi`: `(occurred_at DESC)`
- Chỉ mục `ix_login_log_username`: `(lower((username)))`
- Chỉ mục duy nhất `uq_login_log_event`: `(event_id, occurred_at)`

#### 3.4.24. Quản lý nhật ký lỗi - `QTHT_LOG_LOI`

| Bảng | Mô tả |
|---|---|
| [`admin.error_log`](#admin-error-log) | Nhật ký lỗi máy chủ (5xx, exception không bắt) - WebAdmin-345. Append-only, phân vùng theo tháng. |

<a id="admin-error-log"></a>

##### `admin.error_log`

Nhật ký lỗi máy chủ (5xx, exception không bắt) - WebAdmin-345. Append-only, phân vùng theo tháng.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Mã dòng nhật ký (UUID v7). |
| 2 | `occurred_at` 🔑 | timestamp | x | timezone('UTC', now()) | Thời điểm gặp lỗi; cột phân vùng. |
| 3 | `trace_id` | varchar(64) |  |  | Mã truy vết = X-Request-Id. Nối sang api_log, audit_log, external_call_log. |
| 4 | `subsystem` | varchar(20) | x |  | Phân hệ của app gặp lỗi. |
| 5 | `username` | varchar(100) |  |  | Tên đăng nhập người gọi lúc lỗi. Rỗng khi chưa xác thực. |
| 6 | `account_id` | uuid |  |  | Tài khoản người gọi lúc lỗi. Không khóa ngoại. |
| 7 | `ip_address` | varchar(45) |  |  | Địa chỉ IP người gọi. |
| 8 | `http_method` | varchar(10) |  |  | Phương thức HTTP của request gặp lỗi. |
| 9 | `path` | varchar(500) |  |  | Đường dẫn request gặp lỗi, không kèm query string. |
| 10 | `http_status` | integer |  |  | Mã HTTP đã trả về (500, 503...). |
| 11 | `exception_type` | varchar(200) | x |  | Tên lớp đầy đủ của exception ngoài cùng. |
| 12 | `root_cause_type` | varchar(200) |  |  | Tên lớp của nguyên nhân gốc; rỗng khi không có chuỗi Caused by. |
| 13 | `message` | varchar(2000) |  |  | Thông điệp lỗi, ĐÃ che bí mật (mật khẩu, token, giá trị khóa trong lỗi ràng buộc) và cắt theo trần. |
| 14 | `stack_trace` | text |  |  | Vệt stack, ĐÃ che bí mật và cắt theo trần app.error-log.stack-max-chars. |

- Khóa chính: `(id, occurred_at)`
- Phân vùng: `PARTITION BY RANGE (occurred_at)`
- Ràng buộc `ck_error_log_subsystem`: `(((subsystem) = ANY (ARRAY['PORTAL', 'ADMIN', 'MOBILE', 'EXTERNAL', 'BATCH'])))`
- Chỉ mục `ix_error_log_subsystem`: `(subsystem, occurred_at DESC)`
- Chỉ mục `ix_error_log_time`: `(occurred_at DESC)`
- Chỉ mục `ix_error_log_trace`: `(trace_id)`
- Chỉ mục `ix_error_log_type`: `(exception_type, occurred_at DESC)`

### 3.5. Hạ tầng dùng chung (không gắn một màn cụ thể)

#### 3.5.1. Tệp, thông báo, danh mục thông điệp

Mọi phân hệ đều dùng.

| Bảng | Mô tả |
|---|---|
| [`admin.file_object`](#admin-file-object) | Sổ đăng ký tệp trên MinIO. Nội dung tệp không nằm trong CSDL. |
| [`admin.notification`](#admin-notification) | Thông báo trong ứng dụng cho một tài khoản. Xem Mục 6.11 tài liệu thiết kế. |
| [`admin.message`](#admin-message) | Nội dung thông báo hiển thị. BE trả mã, FE tra bảng này - xem Mục 6.2 tài liệu thiết kế. |
| [`admin.menu_visit`](#admin-menu-visit) | Số lượt vào từng mục menu của mỗi cán bộ. Nguồn xếp hạng Lối tắt trên Trang chủ. |

<a id="admin-file-object"></a>

##### `admin.file_object`

Sổ đăng ký tệp trên MinIO. Nội dung tệp không nằm trong CSDL.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `bucket` | varchar(63) | x |  | Bucket MinIO chứa tệp. |
| 3 | `object_key` | varchar(500) | x |  | Khóa object trong bucket. Do hệ thống sinh, KHÔNG lấy từ tên tệp người dùng gửi lên. |
| 4 | `file_name` | varchar(255) | x |  | Tên tệp gốc người dùng tải lên. |
| 5 | `content_type` | varchar(100) | x |  | Kiểu MIME - quyết định tệp có xem trực tiếp trên trình duyệt được không. |
| 6 | `size_bytes` | bigint | x |  | Cỡ tệp tính bằng byte. |
| 7 | `checksum_sha256` | character(64) | x |  | Băm nội dung thật đã ghi. Dùng để phát hiện tệp bị tráo và để khử trùng lặp sau này. |
| 8 | `purpose` | varchar(30) | x |  | Quyết định loại tệp cho phép, dung lượng tối đa và ai được tải về. |
| 9 | `visibility` | varchar(10) | x |  | PUBLIC = nội dung trang công khai (slider, biểu mẫu). PRIVATE = phải xác thực và đúng quyền. |
| 10 | `scan_status` | varchar(20) | x | 'PENDING' | PENDING chờ quét \| CLEAN sạch \| INFECTED nhiễm \| SKIPPED chưa dựng ClamAV. |
| 11 | `owner_account_id` | uuid |  |  | Tài khoản đã tải lên - dùng để chặn người khác tải tệp không phải của mình. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `uq_file_object_key`: `(bucket, object_key)`
- Khóa ngoại `file_object_owner_account_id_fkey`: `(owner_account_id)` → [`admin.account`](#admin-account) `(id)`
- Ràng buộc `ck_file_scan_status`: `(((scan_status) = ANY (ARRAY['PENDING', 'CLEAN', 'INFECTED', 'SKIPPED'])))`
- Ràng buộc `ck_file_size`: `((size_bytes > 0))`
- Ràng buộc `ck_file_visibility`: `(((visibility) = ANY (ARRAY['PUBLIC', 'PRIVATE'])))`
- Chỉ mục `ix_file_object_hash`: `(checksum_sha256)`
- Chỉ mục `ix_file_object_owner`: `(owner_account_id)`
- Chỉ mục `ix_file_object_purpose`: `(purpose)`

<a id="admin-notification"></a>

##### `admin.notification`

Thông báo trong ứng dụng cho một tài khoản. Xem Mục 6.11 tài liệu thiết kế.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `account_id` | uuid | x |  | admin.account của người nhận. ID trần, không khóa ngoại - thông báo sống lâu hơn tài khoản. |
| 3 | `type` | varchar(30) | x |  | Loại thông báo, quyết định biểu tượng và màu hiển thị. |
| 4 | `title` | varchar(255) | x |  | Tiêu đề thông báo. |
| 5 | `content` | varchar(1000) |  |  | Nội dung thông báo. |
| 6 | `entity_type` | varchar(50) |  |  | Bảng của đối tượng liên quan - để bấm vào là nhảy tới đúng màn. |
| 7 | `entity_id` | uuid |  |  | Khóa chính của đối tượng liên quan. |
| 8 | `link_path` | varchar(500) |  |  | Đường dẫn màn hình để bấm vào là tới nơi. Rỗng thì thông báo chỉ để đọc. |
| 9 | `is_read` | boolean | x | false | Người nhận đã đọc hay chưa. |
| 10 | `read_at` | timestamptz |  |  | Thời điểm đọc. |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_notification_entity`: `(((entity_type IS NULL) = (entity_id IS NULL)))`
- Ràng buộc `ck_notification_read_at`: `(((is_read AND (read_at IS NOT NULL)) OR ((NOT is_read) AND (read_at IS NULL))))`
- Ràng buộc `ck_notification_type`: `(((type) = ANY (ARRAY['DOSSIER', 'PAYMENT', 'SIGNATURE', 'ACCOUNT', 'SYSTEM'])))`
- Chỉ mục `ix_notification_chua_doc`: `(account_id, created_at DESC)`

<a id="admin-message"></a>

##### `admin.message`

Nội dung thông báo hiển thị. BE trả mã, FE tra bảng này - xem Mục 6.2 tài liệu thiết kế.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 - sinh ở tầng ứng dụng nên sắp được theo thời gian tạo. |
| 2 | `code` | varchar(50) | x |  | Mã thông báo, ví dụ MSG-ERR-APP-110. Mã dải APP là của dự án, các dải khác do đặc tả chỉ đích danh. |
| 3 | `type` | varchar(10) GENERATED ALWAYS AS (split_part((code), '-', 2)) STORED |  |  | Cột SINH từ mã: ERR \| SUC \| INF \| CFM \| WRN. Không nhập tay được. |
| 4 | `content_vi` | text | x |  | Nội dung tiếng Việt, tham số dạng {0}, {1}. |
| 5 | `content_en` | text |  |  | Chưa có: đặc tả chỉ cung cấp bản tiếng Việt. Dịch là việc riêng, không tự bịa với văn bản pháp lý. |
| 6 | `display_mode` | varchar(20) | x |  | TOAST \| INLINE \| POPUP - gợi ý cho FE, chuẩn hóa từ cột "Cơ chế hiển thị" của đặc tả. |
| 7 | `display_note` | text |  |  | Phần mô tả chi tiết còn lại của cơ chế hiển thị, giữ nguyên văn khi không rút gọn được. |
| 8 | `actions` | varchar(255) |  |  | Nút tương tác với thông báo dạng POPUP, ví dụ "Đồng ý / Hủy". |

- Cột kỹ thuật: `is_deleted`, `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Duy nhất `message_code_key`: `(code)`
- Ràng buộc `ck_message_code`: `(((code) ~ '^MSG-[A-Z]+(-[A-Z0-9]+)+-[0-9]+$'))`
- Ràng buộc `ck_message_display`: `(((display_mode) = ANY (ARRAY['TOAST', 'INLINE', 'POPUP'])))`
- Ràng buộc `ck_message_type`: `(((type) = ANY (ARRAY['ERR', 'SUC', 'INF', 'CFM', 'WRN'])))`
- Chỉ mục `ix_message_type`: `(type)`

<a id="admin-menu-visit"></a>

##### `admin.menu_visit`

Số lượt vào từng mục menu của mỗi cán bộ. Nguồn xếp hạng Lối tắt trên Trang chủ.

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `account_id` 🔑 | uuid | x |  | Tài khoản đã mở chức năng. |
| 2 | `function_code` 🔑 | varchar(50) | x |  | Mã chức năng đã mở - dựng khối "Chức năng hay dùng" ở Trang chủ. |
| 3 | `visit_count` | bigint | x | 0 | Số lần đã mở, càng nhiều càng xếp trước. |
| 4 | `last_visited_at` | timestamptz | x | now() | Mốc phá hòa khi hai mục bằng số lượt: mục vào gần đây hơn đứng trên. |

- Khóa chính: `(account_id, function_code)`
- Chỉ mục `ix_menu_visit_rank`: `(account_id, visit_count DESC, last_visited_at DESC)`

#### 3.5.2. Ký số USB Token (phiên ký và văn bản trong phiên)

Dùng chung các nghiệp vụ ký số; không có màn riêng, quyền kiểm theo SignTarget của từng nghiệp vụ.

| Bảng | Mô tả |
|---|---|
| [`admin.sign_session`](#admin-sign-session) | Phiên ký số: một lần bấm Ký số (một hoặc nhiều văn bản) của một tài khoản. Hết hạn sau app.signature.session-ttl-seconds; chỉ người tạo hoàn tất hoặc hủy được |
| [`admin.sign_item`](#admin-sign-item) | Một văn bản trong phiên ký: PDF đã dành chỗ chữ ký, mã băm đã gửi phần mềm ký, kết quả và chứng thư người ký. Máy chủ tự xác minh chữ ký nhận về trên đúng mã băm này |

<a id="admin-sign-session"></a>

##### `admin.sign_session`

Phiên ký số: một lần bấm Ký số (một hoặc nhiều văn bản) của một tài khoản. Hết hạn sau app.signature.session-ttl-seconds; chỉ người tạo hoàn tất hoặc hủy được

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `target_type` | varchar(30) | x |  | Loại văn bản ký (SignTarget.type): REGISTRATION_FORM, SERVICE_REFUSAL, COPY_REQUEST, INFO_REQUEST, CORRECTION, REIMBURSEMENT, BTNN_APPROVAL. Không CHECK: loại mới không phải sửa DDL |
| 3 | `sign_method` | varchar(10) | x |  | USB ký bằng USB Token qua phần mềm ký trên máy trạm; BYPASS ký giả lập (đóng khung MÔ PHỎNG, chỉ môi trường thử) |
| 4 | `status` | varchar(30) | x | 'AWAITING_SIGNATURE' | AWAITING_SIGNATURE chờ chữ ký, COMPLETED ký hết, PARTIAL có văn bản ký lỗi (ký lại được), FAILED không văn bản nào ký được, EXPIRED quá hạn, CANCELLED đã hủy |
| 5 | `signer_account_id` | uuid | x |  | Tài khoản tạo phiên (admin.account.id) - người ký |
| 6 | `certificate_serial` | varchar(100) |  |  | Số sê-ri chứng thư số đã kiểm lúc mở phiên (chữ HOA, không số 0 đứng đầu); trống ở phiên giả lập |
| 7 | `expires_at` | timestamptz | x |  | Hạn của phiên; quá hạn thì không nhận chữ ký |
| 8 | `is_simulated` | boolean | x | false | true nghĩa là KHÔNG có chữ ký số thật nào được áp lên văn bản (phiên BYPASS) |
| 9 | `params` | text |  |  | Tham số riêng của nghiệp vụ, JSON phẳng {khóa: giá trị}, chuyển nguyên cho SignTarget ở cả hai pha; trống là không có |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Ràng buộc `ck_sign_session_method`: `(((sign_method) = ANY ((ARRAY['USB', 'BYPASS']))))`
- Ràng buộc `ck_sign_session_status`: `(((status) = ANY ((ARRAY['AWAITING_SIGNATURE', 'COMPLETED', 'PARTIAL', 'FAILED', 'EXPIRED', 'CANCELLED']))))`
- Chỉ mục `ix_sign_session_signer`: `(signer_account_id, created_at)`

<a id="admin-sign-item"></a>

##### `admin.sign_item`

Một văn bản trong phiên ký: PDF đã dành chỗ chữ ký, mã băm đã gửi phần mềm ký, kết quả và chứng thư người ký. Máy chủ tự xác minh chữ ký nhận về trên đúng mã băm này

| # | Cột | Kiểu | Bắt buộc | Mặc định | Mô tả |
|---|---|---|---|---|---|
| 1 | `id` 🔑 | uuid | x |  | Khóa chính, UUID phiên bản 7 |
| 2 | `session_id` | uuid | x |  | Phiên ký chứa văn bản này (admin.sign_session.id) |
| 3 | `owner_id` | uuid | x |  | Đối tượng được ký (hồ sơ, đề nghị...) - ID trần, loại do target_type của phiên quyết định |
| 4 | `owner_label` | varchar(200) |  |  | Tên đọc được của đối tượng (mã hồ sơ...) để màn hình và vết ghi gọi tên |
| 5 | `file_name` | varchar(255) |  |  | Tên tệp PDF sau khi ký |
| 6 | `sub_folder` | varchar(100) |  |  | Nhánh con trên MinIO của tệp đã ký, trong thư mục của FilePurpose do nghiệp vụ khai |
| 7 | `prepared_file_id` | uuid |  |  | PDF đã dành chỗ chữ ký, ở thư mục tạm của phiên (admin.file_object.id) |
| 8 | `signed_attrs` | bytea |  |  | DER của tập thuộc tính ký (CMS signedAttributes) - đúng bytes đã tính mã băm gửi trình duyệt, nhúng lại nguyên vẹn ở pha 2 |
| 9 | `digest` | varchar(64) |  |  | SHA-256 của signed_attrs, base64 - mã băm gửi phần mềm ký; chữ ký nhận về phải đúng trên mã băm này |
| 10 | `doc_number` | varchar(50) |  |  | Số văn bản đã cấp ở pha 1 (nghiệp vụ cấp số trước ký); ký lại dùng lại số này |
| 11 | `status` | varchar(20) | x | 'PREPARED' | PREPARED đã dựng PDF chờ chữ ký, SIGNED đã ký và xử lý sau ký xong, FAILED lỗi (ký lại được), CANCELLED bị hủy hoặc bị phiên mới thay thế |
| 12 | `error_code` | varchar(30) |  |  | Mã thông báo [MSG-...] của lỗi gần nhất |
| 13 | `signed_file_id` | uuid |  |  | PDF đã ký (admin.file_object.id) |
| 14 | `cert_subject` | varchar(500) |  |  | Chủ thể chứng thư người ký |
| 15 | `cert_issuer` | varchar(500) |  |  | Đơn vị cấp chứng thư người ký |
| 16 | `cert_serial` | varchar(100) |  |  | Số sê-ri chứng thư người ký (chữ HOA, không số 0 đứng đầu) |
| 17 | `cert_valid_from` | timestamptz |  |  | Chứng thư có hiệu lực từ |
| 18 | `cert_valid_to` | timestamptz |  |  | Chứng thư có hiệu lực đến |
| 19 | `signing_cert` | bytea |  |  | Chứng thư người ký, DER (thông tin công khai) |
| 20 | `prepared_at` | timestamptz |  |  | Thời điểm dựng PDF ở pha 1 - ngày in lên văn bản |
| 21 | `signed_at` | timestamptz |  |  | Thời điểm ký thành công (pha 2) |
| 22 | `timestamp_at` | timestamptz |  |  | Thời điểm ghi trong dấu thời gian của máy chủ TSA; trống khi không có dấu thời gian (phiên giả lập) |
| 23 | `revocation_status` | varchar(20) |  |  | GOOD chưa bị thu hồi, REVOKED đã thu hồi, UNKNOWN không kiểm được (hết mạng - cho qua khi cấu hình revocation-required = false), NOT_CHECKED chưa kiểm hoặc phiên giả lập |

- Cột kỹ thuật: `created_by`, `created_at`, `updated_by`, `updated_at`
- Khóa chính: `(id)`
- Khóa ngoại `sign_item_session_id_fkey`: `(session_id)` → [`admin.sign_session`](#admin-sign-session) `(id)` ON DELETE CASCADE
- Ràng buộc `ck_sign_item_revocation`: `(((revocation_status IS NULL) OR ((revocation_status) = ANY ((ARRAY['GOOD', 'REVOKED', 'UNKNOWN', 'NOT_CHECKED'])))))`
- Ràng buộc `ck_sign_item_status`: `(((status) = ANY ((ARRAY['PREPARED', 'SIGNED', 'FAILED', 'CANCELLED']))))`
- Chỉ mục `ix_sign_item_owner`: `(owner_id, status)`
- Chỉ mục `ix_sign_item_session`: `(session_id)`

## 4. Tra ngược: bảng → chức năng

| Bảng | Chức năng |
|---|---|
| [`admin.account`](#admin-account) | Quản lý tài khoản cán bộ (`QTHT_TK_CAN_BO`) |
| [`admin.account_group`](#admin-account-group) | Quản lý nhóm người dùng (`QTHT_NHOM_ND`) |
| [`admin.account_role`](#admin-account-role) | Quản lý vai trò (`QTHT_VAI_TRO`) |
| [`admin.admin_unit`](#admin-admin-unit) | Danh mục Địa bàn (`QTHT_DIA_BAN`) |
| [`admin.admin_unit_change`](#admin-admin-unit-change) | Danh mục Địa bàn (`QTHT_DIA_BAN`) |
| [`admin.api_log`](#admin-api-log) | Quản lý nhật ký hệ thống (`QTHT_LOG_API`) |
| [`admin.audit_log`](#admin-audit-log) | Quản lý lịch sử thay đổi (`QTHT_NHAT_KY`) |
| [`admin.backup_history`](#admin-backup-history) | Quản lý sao lưu dữ liệu (`QTHT_SAO_LUU`) |
| [`admin.catalog_item`](#admin-catalog-item) | Quản lý danh mục (`QTHT_DANH_MUC`) |
| [`admin.catalog_item_dependency`](#admin-catalog-item-dependency) | Quản lý danh mục (`QTHT_DANH_MUC`) |
| [`admin.catalog_item_unit`](#admin-catalog-item-unit) | Quản lý danh mục (`QTHT_DANH_MUC`) |
| [`admin.catalog_type`](#admin-catalog-type) | Quản lý loại danh mục (`QTHT_LOAI_DANH_MUC`) |
| [`admin.catalog_value_source`](#admin-catalog-value-source) | Quản lý loại danh mục (`QTHT_LOAI_DANH_MUC`) |
| [`admin.cms_area_style`](#admin-cms-area-style) | Quản lý nội dung (CMS) (`QTHT_CMS`) |
| [`admin.cms_content_block`](#admin-cms-content-block) | Quản lý nội dung (CMS) (`QTHT_CMS`) |
| [`admin.cms_item`](#admin-cms-item) | Quản lý nội dung (CMS) (`QTHT_CMS`) |
| [`admin.cms_layout_cell`](#admin-cms-layout-cell) | Quản lý nội dung (CMS) (`QTHT_CMS`) |
| [`admin.cms_layout_row`](#admin-cms-layout-row) | Quản lý nội dung (CMS) (`QTHT_CMS`) |
| [`admin.cms_layout_version`](#admin-cms-layout-version) | Quản lý nội dung (CMS) (`QTHT_CMS`) |
| [`admin.config`](#admin-config) | Quản lý cấu hình (`QTHT_CAU_HINH`) |
| [`admin.config_entry`](#admin-config-entry) | Quản lý cấu hình (`QTHT_CAU_HINH`) |
| [`admin.customer`](#admin-customer) | Quản lý tài khoản khách hàng (`QTHT_TK_KHACH_HANG`) |
| [`admin.customer_attachment`](#admin-customer-attachment) | Quản lý tài khoản khách hàng (`QTHT_TK_KHACH_HANG`) |
| [`admin.doc_number_sequence`](#admin-doc-number-sequence) | Quản lý sổ văn bản (`QTHT_SO_VAN_BAN`) |
| [`admin.document_template_version`](#admin-document-template-version) | Quản lý mẫu văn bản (`QTHT_MAU_VAN_BAN`) |
| [`admin.dvc_result_file`](#admin-dvc-result-file) | Nhật ký đồng bộ Dịch vụ công (`QTHT_DONG_BO_DVC`) |
| [`admin.dvc_sync_attempt`](#admin-dvc-sync-attempt) | Nhật ký đồng bộ Dịch vụ công (`QTHT_DONG_BO_DVC`) |
| [`admin.dvc_sync_log`](#admin-dvc-sync-log) | Nhật ký đồng bộ Dịch vụ công (`QTHT_DONG_BO_DVC`) |
| [`admin.email_queue`](#admin-email-queue) | Quản lý hàng đợi email (`QTHT_EMAIL`) |
| [`admin.email_template`](#admin-email-template) | Quản lý hàng đợi email (`QTHT_EMAIL`) |
| [`admin.error_log`](#admin-error-log) | Quản lý nhật ký lỗi (`QTHT_LOG_LOI`) |
| [`admin.external_call_log`](#admin-external-call-log) | Nhật ký tích hợp hệ thống (`QTHT_LOG_NGOAI`) |
| [`admin.file_object`](#admin-file-object) | Tệp, thông báo, danh mục thông điệp |
| [`admin.gqtthc_event`](#admin-gqtthc-event) | Nhật ký đồng bộ Dịch vụ công (`QTHT_DONG_BO_DVC`) |
| [`admin.inbox`](#admin-inbox) | Kết nối chia sẻ dữ liệu (`QTHT_KET_NOI`) |
| [`admin.inbox_file`](#admin-inbox-file) | Kết nối chia sẻ dữ liệu (`QTHT_KET_NOI`) |
| [`admin.job_run`](#admin-job-run) | Lịch sử chạy tiến trình (`QTHT_LICH_SU_JOB`) |
| [`admin.job_watermark`](#admin-job-watermark) | Lịch sử chạy tiến trình (`QTHT_LICH_SU_JOB`) |
| [`admin.login_log`](#admin-login-log) | Quản lý nhật ký đăng nhập (`QTHT_LOG_DANG_NHAP`) |
| [`admin.menu_visit`](#admin-menu-visit) | Tệp, thông báo, danh mục thông điệp |
| [`admin.message`](#admin-message) | Tệp, thông báo, danh mục thông điệp |
| [`admin.notification`](#admin-notification) | Tệp, thông báo, danh mục thông điệp |
| [`admin.org_unit`](#admin-org-unit) | Quản lý cơ cấu tổ chức (`QTHT_TO_CHUC`) |
| [`admin.org_unit_change`](#admin-org-unit-change) | Quản lý cơ cấu tổ chức (`QTHT_TO_CHUC`) |
| [`admin.org_unit_proxy`](#admin-org-unit-proxy) | Quản lý cơ cấu tổ chức (`QTHT_TO_CHUC`) |
| [`admin.org_unit_report_role`](#admin-org-unit-report-role) | Quản lý cơ cấu tổ chức (`QTHT_TO_CHUC`) |
| [`admin.org_unit_succession`](#admin-org-unit-succession) | Quản lý cơ cấu tổ chức (`QTHT_TO_CHUC`) |
| [`admin.partner`](#admin-partner) | Kết nối chia sẻ dữ liệu (`QTHT_KET_NOI`) |
| [`admin.partner_api`](#admin-partner-api) | Kết nối chia sẻ dữ liệu (`QTHT_KET_NOI`) |
| [`admin.partner_nonce`](#admin-partner-nonce) | Kết nối chia sẻ dữ liệu (`QTHT_KET_NOI`) |
| [`admin.permission`](#admin-permission) | Quản lý chức năng (`QTHT_QUYEN`) |
| [`admin.role`](#admin-role) | Quản lý vai trò (`QTHT_VAI_TRO`) |
| [`admin.role_permission`](#admin-role-permission) | Quản lý chức năng (`QTHT_QUYEN`) |
| [`admin.sign_item`](#admin-sign-item) | Ký số USB Token (phiên ký và văn bản trong phiên) |
| [`admin.sign_session`](#admin-sign-session) | Ký số USB Token (phiên ký và văn bản trong phiên) |
| [`admin.site_language`](#admin-site-language) | Quản lý nội dung (CMS) (`QTHT_CMS`) |
| [`admin.user_group`](#admin-user-group) | Quản lý nhóm người dùng (`QTHT_NHOM_ND`) |
| [`admin.user_group_role`](#admin-user-group-role) | Quản lý nhóm người dùng (`QTHT_NHOM_ND`) |
| [`admin.work_calendar`](#admin-work-calendar) | Quản lý lịch làm việc (`QTHT_LICH_LAM_VIEC`) |
| [`admin.work_calendar_day_off`](#admin-work-calendar-day-off) | Quản lý lịch làm việc (`QTHT_LICH_LAM_VIEC`) |
| [`admin.work_calendar_weekday`](#admin-work-calendar-weekday) | Quản lý lịch làm việc (`QTHT_LICH_LAM_VIEC`) |
| [`bpbd.appraisal_request`](#bpbd-appraisal-request) | Quản lý hướng dẫn nghiệp vụ và thẩm định (`DKGD_HUONG_DAN_THAM_DINH`) |
| [`bpbd.asset`](#bpbd-asset) | Hồ sơ đăng ký - lõi dùng chung |
| [`bpbd.asset_index`](#bpbd-asset-index) | Hồ sơ đăng ký - lõi dùng chung |
| [`bpbd.asset_vehicle`](#bpbd-asset-vehicle) | Hồ sơ đăng ký - lõi dùng chung |
| [`bpbd.asset_vehicle_registered`](#bpbd-asset-vehicle-registered) | Hồ sơ đăng ký - lõi dùng chung |
| [`bpbd.citizen_case`](#bpbd-citizen-case) | Quản lý tiếp công dân và giải quyết khiếu nại, tố cáo (`DKGD_TIEP_CONG_DAN`) |
| [`bpbd.correction_request`](#bpbd-correction-request) | Chỉnh lý thông tin/Hủy/Khôi phục đăng ký (`DKGD_CHINH_LY`) |
| [`bpbd.correction_request_event`](#bpbd-correction-request-event) | Chỉnh lý thông tin/Hủy/Khôi phục đăng ký (`DKGD_CHINH_LY`) |
| [`bpbd.correction_request_file`](#bpbd-correction-request-file) | Chỉnh lý thông tin/Hủy/Khôi phục đăng ký (`DKGD_CHINH_LY`) |
| [`bpbd.correction_request_signature`](#bpbd-correction-request-signature) | Chỉnh lý thông tin/Hủy/Khôi phục đăng ký (`DKGD_CHINH_LY`) |
| [`bpbd.db_access_request`](#bpbd-db-access-request) | Quản lý cấp mã số sử dụng CSDL (`DKGD_MA_CSDL`) |
| [`bpbd.db_access_request_history`](#bpbd-db-access-request-history) | Quản lý cấp mã số sử dụng CSDL (`DKGD_MA_CSDL`) |
| [`bpbd.disposal_notice`](#bpbd-disposal-notice) | Đăng ký thông báo xử lý tài sản (`KH_TB_XU_LY_TS`) |
| [`bpbd.dossier`](#bpbd-dossier) | Hồ sơ đăng ký - lõi dùng chung |
| [`bpbd.dossier_history`](#bpbd-dossier-history) | Hồ sơ đăng ký - lõi dùng chung |
| [`bpbd.dossier_signature`](#bpbd-dossier-signature) | Hồ sơ đăng ký - lõi dùng chung |
| [`bpbd.dossier_version`](#bpbd-dossier-version) | Hồ sơ đăng ký - lõi dùng chung |
| [`bpbd.duplicate_review`](#bpbd-duplicate-review) | Lọc phiếu trùng lặp (`DKGD_LOC_TRUNG`) |
| [`bpbd.fee_collection`](#bpbd-fee-collection) | Quản lý thu phí/hoàn phí (`QLP_THU_PHI`) |
| [`bpbd.fee_refund`](#bpbd-fee-refund) | Quản lý thu phí/hoàn phí (`QLP_THU_PHI`) |
| [`bpbd.fee_schedule`](#bpbd-fee-schedule) | Quản lý Biểu phí (`QTHT_BIEU_PHI`) |
| [`bpbd.guidance_request`](#bpbd-guidance-request) | Quản lý hướng dẫn nghiệp vụ và thẩm định (`DKGD_HUONG_DAN_THAM_DINH`) |
| [`bpbd.intake_document`](#bpbd-intake-document) | Tiếp nhận hồ sơ (`DKGD_TIEP_NHAN`) |
| [`bpbd.legal_draft`](#bpbd-legal-draft) | Quản lý tham mưu xây dựng VBQPPL, chương trình, KH công tác (`DKGD_THAM_MUU`) |
| [`bpbd.legal_review`](#bpbd-legal-review) | Quản lý tham mưu xây dựng VBQPPL, chương trình, KH công tác (`DKGD_THAM_MUU`) |
| [`bpbd.misc_content`](#bpbd-misc-content) | Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học (`DKGD_TAP_HUAN_NCKH`) |
| [`bpbd.oversight_member`](#bpbd-oversight-member) | Quản lý kiểm tra và theo dõi thi hành pháp luật (`DKGD_KIEM_TRA_THEO_DOI`) |
| [`bpbd.oversight_plan`](#bpbd-oversight-plan) | Quản lý kiểm tra và theo dõi thi hành pháp luật (`DKGD_KIEM_TRA_THEO_DOI`) |
| [`bpbd.oversight_result`](#bpbd-oversight-result) | Quản lý kiểm tra và theo dõi thi hành pháp luật (`DKGD_KIEM_TRA_THEO_DOI`) |
| [`bpbd.oversight_round`](#bpbd-oversight-round) | Quản lý kiểm tra và theo dõi thi hành pháp luật (`DKGD_KIEM_TRA_THEO_DOI`) |
| [`bpbd.oversight_round_history`](#bpbd-oversight-round-history) | Quản lý kiểm tra và theo dõi thi hành pháp luật (`DKGD_KIEM_TRA_THEO_DOI`) |
| [`bpbd.paper_intake`](#bpbd-paper-intake) | Tiếp nhận hồ sơ (`DKGD_TIEP_NHAN`) |
| [`bpbd.party`](#bpbd-party) | Hồ sơ đăng ký - lõi dùng chung |
| [`bpbd.payment_transaction`](#bpbd-payment-transaction) | Quản lý đối soát thanh toán (`QTHT_DOI_SOAT`) |
| [`bpbd.receivable`](#bpbd-receivable) | Quản lý thu phí/hoàn phí (`QLP_THU_PHI`) |
| [`bpbd.reconciliation`](#bpbd-reconciliation) | Quản lý đối soát thanh toán (`QTHT_DOI_SOAT`) |
| [`bpbd.reconciliation_history`](#bpbd-reconciliation-history) | Quản lý đối soát thanh toán (`QTHT_DOI_SOAT`) |
| [`bpbd.registration`](#bpbd-registration) | Hồ sơ đăng ký - lõi dùng chung |
| [`bpbd.research_milestone`](#bpbd-research-milestone) | Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học (`DKGD_TAP_HUAN_NCKH`) |
| [`bpbd.research_topic`](#bpbd-research-topic) | Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học (`DKGD_TAP_HUAN_NCKH`) |
| [`bpbd.screening_sample`](#bpbd-screening-sample) | Hồ sơ đăng ký - lõi dùng chung |
| [`bpbd.training_plan`](#bpbd-training-plan) | Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học (`DKGD_TAP_HUAN_NCKH`) |
| [`bpbd.work_attachment`](#bpbd-work-attachment) | Nghiệp vụ chuyên ngành - tệp đính kèm dùng chung |
| [`bpbd.work_plan`](#bpbd-work-plan) | Quản lý tham mưu xây dựng VBQPPL, chương trình, KH công tác (`DKGD_THAM_MUU`) |
| [`bpbd.workflow_transition`](#bpbd-workflow-transition) | Hồ sơ đăng ký - lõi dùng chung |
| [`btnn.appeal_recommendation`](#btnn-appeal-recommendation) | Kiến nghị người có thẩm quyền kháng nghị bản án (`BTNN_KN_KHANG_NGHI`) |
| [`btnn.btnn_dashboard_config`](#btnn-btnn-dashboard-config) | Cấu hình lựa chọn hình thức hiển thị thông tin về tình hình quản lý công tác BTNN (`BTNN_DB_CAU_HINH`) |
| [`btnn.business_question`](#btnn-business-question) | Hỏi đáp nghiệp vụ (`BTNN_HOI_DAP_NGHIEP_VU`) |
| [`btnn.claim`](#btnn-claim) | Hồ sơ vụ việc - lõi dùng chung |
| [`btnn.claim_attachment`](#btnn-claim-attachment) | Hồ sơ vụ việc - lõi dùng chung |
| [`btnn.claim_code_alias`](#btnn-claim-code-alias) | Giải quyết yêu cầu bồi thường (`BTNN_GIAI_QUYET`) |
| [`btnn.claim_collaborator`](#btnn-claim-collaborator) | Hồ sơ vụ việc - lõi dùng chung |
| [`btnn.claim_damage`](#btnn-claim-damage) | Hồ sơ vụ việc - lõi dùng chung |
| [`btnn.claim_decision`](#btnn-claim-decision) | Quyết định giải quyết bồi thường (`BTNN_QUYET_DINH`) |
| [`btnn.claim_decision_amendment`](#btnn-claim-decision-amendment) | Quyết định giải quyết bồi thường (`BTNN_QUYET_DINH`) |
| [`btnn.claim_decision_amendment_damage`](#btnn-claim-decision-amendment-damage) | Quyết định giải quyết bồi thường (`BTNN_QUYET_DINH`) |
| [`btnn.claim_decision_damage`](#btnn-claim-decision-damage) | Quyết định giải quyết bồi thường (`BTNN_QUYET_DINH`) |
| [`btnn.claim_decision_request`](#btnn-claim-decision-request) | Quyết định giải quyết bồi thường (`BTNN_QUYET_DINH`) |
| [`btnn.claim_decision_validity_doc`](#btnn-claim-decision-validity-doc) | Quyết định giải quyết bồi thường (`BTNN_QUYET_DINH`) |
| [`btnn.claim_decision_validity_log`](#btnn-claim-decision-validity-log) | Quyết định giải quyết bồi thường (`BTNN_QUYET_DINH`) |
| [`btnn.claim_handler`](#btnn-claim-handler) | Hồ sơ vụ việc - lõi dùng chung |
| [`btnn.claim_honour`](#btnn-claim-honour) | Giải quyết yêu cầu bồi thường (`BTNN_GIAI_QUYET`) |
| [`btnn.claim_honour_postponement`](#btnn-claim-honour-postponement) | Giải quyết yêu cầu bồi thường (`BTNN_GIAI_QUYET`) |
| [`btnn.claim_redo`](#btnn-claim-redo) | Hồ sơ vụ việc - lõi dùng chung |
| [`btnn.claim_supplement_request`](#btnn-claim-supplement-request) | Hồ sơ vụ việc - lõi dùng chung |
| [`btnn.claim_verification_round`](#btnn-claim-verification-round) | Hồ sơ vụ việc - lõi dùng chung |
| [`btnn.complaint_case`](#btnn-complaint-case) | Khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN (`BTNN_KNTC`) |
| [`btnn.decision_cancel_request`](#btnn-decision-cancel-request) | Yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT (`BTNN_YC_HUY_QD`) |
| [`btnn.directive_document`](#btnn-directive-document) | Văn bản chỉ đạo, điều hành do Trung ương ban hành (`BTNN_VB_CHI_DAO_TW`) |
| [`btnn.focal_member`](#btnn-focal-member) | Thông tin đầu mối thực hiện công tác BTNN (`BTNN_DAU_MOI`) |
| [`btnn.focal_version`](#btnn-focal-version) | Thông tin đầu mối thực hiện công tác BTNN (`BTNN_DAU_MOI`) |
| [`btnn.focal_version_change`](#btnn-focal-version-change) | Thông tin đầu mối thực hiện công tác BTNN (`BTNN_DAU_MOI`) |
| [`btnn.funding_payment_entry`](#btnn-funding-payment-entry) | Quản lý kinh phí bồi thường (`BTNN_KINH_PHI`) |
| [`btnn.funding_recovery_entry`](#btnn-funding-recovery-entry) | Quản lý kinh phí bồi thường (`BTNN_KINH_PHI`) |
| [`btnn.funding_request`](#btnn-funding-request) | Quản lý kinh phí bồi thường (`BTNN_KINH_PHI`) |
| [`btnn.funding_request_attachment`](#btnn-funding-request-attachment) | Quản lý kinh phí bồi thường (`BTNN_KINH_PHI`) |
| [`btnn.funding_request_document`](#btnn-funding-request-document) | Quản lý kinh phí bồi thường (`BTNN_KINH_PHI`) |
| [`btnn.funding_request_item`](#btnn-funding-request-item) | Quản lý kinh phí bồi thường (`BTNN_KINH_PHI`) |
| [`btnn.funding_request_link`](#btnn-funding-request-link) | Quản lý kinh phí bồi thường (`BTNN_KINH_PHI`) |
| [`btnn.guidance_case`](#btnn-guidance-case) | Hướng dẫn nghiệp vụ (`BTNN_HUONG_DAN`) |
| [`btnn.inspection`](#btnn-inspection) | Kiểm tra công tác BTNN (`BTNN_KIEM_TRA`) |
| [`btnn.inspection_member`](#btnn-inspection-member) | Kiểm tra công tác BTNN (`BTNN_KIEM_TRA`) |
| [`btnn.intake_flow`](#btnn-intake-flow) | Cấu hình luồng phân công/ký duyệt BTNN (`BTNN_LUONG_TIEP_NHAN`) |
| [`btnn.intake_flow_business`](#btnn-intake-flow-business) | Cấu hình luồng phân công/ký duyệt BTNN (`BTNN_LUONG_TIEP_NHAN`) |
| [`btnn.intake_flow_step`](#btnn-intake-flow-step) | Cấu hình luồng phân công/ký duyệt BTNN (`BTNN_LUONG_TIEP_NHAN`) |
| [`btnn.intake_flow_step_group`](#btnn-intake-flow-step-group) | Cấu hình luồng phân công/ký duyệt BTNN (`BTNN_LUONG_TIEP_NHAN`) |
| [`btnn.intake_flow_step_position`](#btnn-intake-flow-step-position) | Cấu hình luồng phân công/ký duyệt BTNN (`BTNN_LUONG_TIEP_NHAN`) |
| [`btnn.intake_flow_step_unit`](#btnn-intake-flow-step-unit) | Cấu hình luồng phân công/ký duyệt BTNN (`BTNN_LUONG_TIEP_NHAN`) |
| [`btnn.intake_flow_version`](#btnn-intake-flow-version) | Cấu hình luồng phân công/ký duyệt BTNN (`BTNN_LUONG_TIEP_NHAN`) |
| [`btnn.international_cooperation`](#btnn-international-cooperation) | Hợp tác quốc tế (`BTNN_HOP_TAC_QT`) |
| [`btnn.issued_document`](#btnn-issued-document) | Văn bản, biểu mẫu, sổ sách về công tác BTNN theo thẩm quyền (`BTNN_VAN_BAN_BIEU_MAU`) |
| [`btnn.judicial_coordination`](#btnn-judicial-coordination) | Phối hợp thực hiện công tác BTNN (`BTNN_PHOI_HOP_TO_TUNG`) |
| [`btnn.legal_inquiry`](#btnn-legal-inquiry) | Giải đáp vướng mắc trong việc áp dụng pháp luật về TNBTCNN (`BTNN_GIAI_DAP_VM`) |
| [`btnn.management_attachment`](#btnn-management-attachment) | Nghiệp vụ quản lý nhà nước BTNN - bảng dùng chung |
| [`btnn.management_response`](#btnn-management-response) | Nghiệp vụ quản lý nhà nước BTNN - bảng dùng chung |
| [`btnn.reimbursement`](#btnn-reimbursement) | Xem xét trách nhiệm hoàn trả (`BTNN_HOAN_TRA`) |
| [`btnn.reimbursement_attachment`](#btnn-reimbursement-attachment) | Xem xét trách nhiệm hoàn trả (`BTNN_HOAN_TRA`) |
| [`btnn.reimbursement_council_member`](#btnn-reimbursement-council-member) | Xem xét trách nhiệm hoàn trả (`BTNN_HOAN_TRA`) |
| [`btnn.reimbursement_decision`](#btnn-reimbursement-decision) | Xem xét trách nhiệm hoàn trả (`BTNN_HOAN_TRA`) |
| [`btnn.reimbursement_decision_officer`](#btnn-reimbursement-decision-officer) | Xem xét trách nhiệm hoàn trả (`BTNN_HOAN_TRA`) |
| [`btnn.reimbursement_officer`](#btnn-reimbursement-officer) | Xem xét trách nhiệm hoàn trả (`BTNN_HOAN_TRA`) |
| [`btnn.reimbursement_payment`](#btnn-reimbursement-payment) | Xem xét trách nhiệm hoàn trả (`BTNN_HOAN_TRA`) |
| [`btnn.reimbursement_review`](#btnn-reimbursement-review) | Kiến nghị Thủ trưởng cơ quan xem xét lại quyết định hoàn trả (`BTNN_KN_XEM_XET_HT`) |
| [`btnn.reimbursement_unit`](#btnn-reimbursement-unit) | Xem xét trách nhiệm hoàn trả (`BTNN_HOAN_TRA`) |
| [`btnn.related_database_record`](#btnn-related-database-record) | Thông tin từ các CSDL có liên quan đến công tác BTNN (`BTNN_CSDL_LQ`) |
| [`btnn.report_flow`](#btnn-report-flow) | Cấu hình luồng báo cáo phân hệ Bồi thường nhà nước (`BTNN_LUONG_BAO_CAO`) |
| [`btnn.report_flow_sender`](#btnn-report-flow-sender) | Cấu hình luồng báo cáo phân hệ Bồi thường nhà nước (`BTNN_LUONG_BAO_CAO`) |
| [`btnn.report_flow_usage`](#btnn-report-flow-usage) | Cấu hình luồng báo cáo phân hệ Bồi thường nhà nước (`BTNN_LUONG_BAO_CAO`) |
| [`btnn.scoring_attachment`](#btnn-scoring-attachment) | Quản lý chấm điểm công tác BTNN (`BTNN_CHAM_DIEM`) |
| [`btnn.scoring_criterion`](#btnn-scoring-criterion) | Bộ tiêu chí chấm điểm (`BTNN_BO_TIEU_CHI`) |
| [`btnn.scoring_criterion_option`](#btnn-scoring-criterion-option) | Bộ tiêu chí chấm điểm (`BTNN_BO_TIEU_CHI`) |
| [`btnn.scoring_event`](#btnn-scoring-event) | Quản lý chấm điểm công tác BTNN (`BTNN_CHAM_DIEM`) |
| [`btnn.scoring_initiative`](#btnn-scoring-initiative) | Quản lý chấm điểm công tác BTNN (`BTNN_CHAM_DIEM`) |
| [`btnn.scoring_period`](#btnn-scoring-period) | Quản lý chấm điểm công tác BTNN (`BTNN_CHAM_DIEM`) |
| [`btnn.scoring_result`](#btnn-scoring-result) | Quản lý chấm điểm công tác BTNN (`BTNN_CHAM_DIEM`) |
| [`btnn.scoring_result_option`](#btnn-scoring-result-option) | Quản lý chấm điểm công tác BTNN (`BTNN_CHAM_DIEM`) |
| [`btnn.strategy_policy`](#btnn-strategy-policy) | Xây dựng chiến lược, chính sách về công tác BTNN (`BTNN_CHIEN_LUOC`) |
| [`btnn.supervision_case`](#btnn-supervision-case) | Theo dõi, đôn đốc công tác BTNN (`BTNN_THEO_DOI`) |
| [`btnn.training_plan`](#btnn-training-plan) | Tập huấn, bồi dưỡng (`BTNN_TAP_HUAN`) |
| [`btnn.tt08_indicator`](#btnn-tt08-indicator) | Quản lý kỳ báo cáo, nhập liệu biểu mẫu Thông tư 08/2019/TT-BTP (`BTNN_KY_BAO_CAO_TT08`) |
| [`btnn.tt08_m01_row`](#btnn-tt08-m01-row) | Quản lý kỳ báo cáo, nhập liệu biểu mẫu Thông tư 08/2019/TT-BTP (`BTNN_KY_BAO_CAO_TT08`) |
| [`btnn.tt08_m05_row`](#btnn-tt08-m05-row) | Quản lý kỳ báo cáo, nhập liệu biểu mẫu Thông tư 08/2019/TT-BTP (`BTNN_KY_BAO_CAO_TT08`) |
| [`btnn.tt08_member_exclusion`](#btnn-tt08-member-exclusion) | Quản lý kỳ báo cáo, nhập liệu biểu mẫu Thông tư 08/2019/TT-BTP (`BTNN_KY_BAO_CAO_TT08`) |
| [`btnn.tt08_period`](#btnn-tt08-period) | Quản lý kỳ báo cáo, nhập liệu biểu mẫu Thông tư 08/2019/TT-BTP (`BTNN_KY_BAO_CAO_TT08`) |
| [`btnn.victim_support`](#btnn-victim-support) | Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường (`BTNN_HO_TRO_NBTH`) |
| [`btnn.violation_recommendation`](#btnn-violation-recommendation) | Kiến nghị cơ quan có thẩm quyền xử lý vi phạm (`BTNN_KN_XU_LY_VP`) |
| [`btnn.work_report`](#btnn-work-report) | Báo cáo công tác BTNN (`BTNN_BC_CONG_TAC`) |
| [`btnn.workflow_approval`](#btnn-workflow-approval) | Phê duyệt luồng ký BTNN (`BTNN_PHE_DUYET`) |
| [`btnn.workflow_approval_document`](#btnn-workflow-approval-document) | Phê duyệt luồng ký BTNN (`BTNN_PHE_DUYET`) |
| [`btnn.workflow_approval_level`](#btnn-workflow-approval-level) | Phê duyệt luồng ký BTNN (`BTNN_PHE_DUYET`) |
| [`btnn.workflow_approval_signature`](#btnn-workflow-approval-signature) | Phê duyệt luồng ký BTNN (`BTNN_PHE_DUYET`) |
| [`btnn.workflow_assignment`](#btnn-workflow-assignment) | Phê duyệt luồng ký BTNN (`BTNN_PHE_DUYET`) |
| [`btnn.workflow_file_version`](#btnn-workflow-file-version) | Phê duyệt luồng ký BTNN (`BTNN_PHE_DUYET`) |
| [`btnn.workflow_history`](#btnn-workflow-history) | Phê duyệt luồng ký BTNN (`BTNN_PHE_DUYET`) |
| [`btnn.workflow_route`](#btnn-workflow-route) | Phê duyệt luồng ký BTNN (`BTNN_PHE_DUYET`) |
| [`btnn.workflow_sign_box`](#btnn-workflow-sign-box) | Phê duyệt luồng ký BTNN (`BTNN_PHE_DUYET`) |
| [`support.faq`](#support-faq) | Quản lý câu hỏi và trả lời thường gặp (`HTND_FAQ`) |
| [`support.legal_document`](#support-legal-document) | Quản lý thông tin tư liệu VBQPPL (`HTND_VBQPPL`) |
| [`support.resource_file`](#support-resource-file) | Tệp đính kèm FAQ / VBQPPL |
| [`support.support_request`](#support-support-request) | Quản lý yêu cầu hỗ trợ (`HTND_YEU_CAU`) |
| [`support.support_request_file`](#support-support-request-file) | Quản lý yêu cầu hỗ trợ (`HTND_YEU_CAU`) |
| [`support.support_request_reply`](#support-support-request-reply) | Quản lý yêu cầu hỗ trợ (`HTND_YEU_CAU`) |
