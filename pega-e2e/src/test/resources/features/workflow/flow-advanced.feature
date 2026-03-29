# language: vi
@api @workflow
Tính năng: Flow Advanced — Fork/Join, SubProcess, FlowAction
  Là một BPM Platform
  Tôi muốn thực thi flows phức tạp với parallel execution và subprocesses

  # Fork/Join (Split AND)
  Tình huống: Fork shape tạo parallel tokens
    Cho flow có ForkShape (AND) với 2 nhánh song song
    Khi flow đến ForkShape
    Thì 2 flow tokens được tạo (mỗi nhánh 1 token)
    Và cả 2 nhánh chạy đồng thời

  Tình huống: Join AND chờ tất cả nhánh hoàn thành
    Cho flow có Fork AND → 2 nhánh → Join AND
    Khi chỉ 1 nhánh hoàn thành
    Thì flow KHÔNG advance qua JoinShape
    Khi cả 2 nhánh hoàn thành
    Thì flow advance qua JoinShape

  Tình huống: Join OR advance ngay khi 1 nhánh xong
    Cho flow có Fork → 2 nhánh → Join OR
    Khi nhánh đầu tiên hoàn thành
    Thì flow advance qua JoinShape ngay
    Và nhánh còn lại bị cancel

  # SubProcess
  Tình huống: SubProcess tạo FlowInstance con
    Cho flow có SubProcessShape tham chiếu flow "VerifyDocuments"
    Khi flow đến SubProcessShape
    Thì FlowInstance con được tạo cho "VerifyDocuments"
    Và flow cha PAUSE tại SubProcessShape

  Tình huống: Flow cha resume khi SubProcess hoàn thành
    Cho flow cha đang PAUSE tại SubProcessShape
    Khi FlowInstance con COMPLETED
    Thì flow cha resume và advance đến shape tiếp theo

  # FlowAction pre/post processing
  Tình huống: FlowAction chạy preProcessing trước khi advance
    Cho assignment có FlowAction "Submit" với preProcessing RunDataTransform "ValidateData"
    Khi operator click "Submit"
    Thì DataTransform "ValidateData" chạy trước
    Và flow advance sau đó

  Tình huống: FlowAction LOCAL không advance flow
    Cho assignment có FlowAction "SaveDraft" với type LOCAL
    Khi operator click "SaveDraft"
    Thì data được lưu
    Và flow KHÔNG advance (vẫn ở assignment hiện tại)

  # Activity execution
  Tình huống: UtilityShape execute Activity
    Cho flow có UtilityShape tham chiếu Activity "CalculateFee"
    Khi flow đến UtilityShape
    Thì Activity "CalculateFee" được thực thi tự động
    Và flow advance đến shape tiếp theo

  # SplitForEach
  Tình huống: SplitForEach chạy subprocess cho mỗi item trong PageList
    Cho flow có SplitForEachShape iterate ".OrderItems" (3 items)
    Khi flow đến SplitForEachShape
    Thì 3 FlowInstance con được tạo (1 per item)

  # Wait shape
  Tình huống: WaitShape pause flow cho đến khi condition met
    Cho flow có WaitShape với waitCondition timeout 2 giây
    Khi flow đến WaitShape
    Thì flow PAUSE
    Và sau 2 giây flow tự động resume
