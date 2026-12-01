const vi = {
  reaction: {
    choose: 'Chọn phản ứng',
    custom: 'Hoặc tự nhập phương trình chưa cân bằng',
    placeholder: 'Ví dụ: CH4 + O2 -> CO2 + H2O',
    inputLabel: 'Phương trình hoá học',
    simulate: 'Mô phỏng',
    balanced: 'Phương trình đã cân bằng',
    atomsTitle: 'Số nguyên tử hai vế',
    element: 'Nguyên tố',
    before: 'Trước phản ứng',
    after: 'Sau phản ứng',
    conservationNote:
      'Nguyên tử không mất đi, không sinh ra, chỉ liên kết lại theo cách khác. Vì vậy tổng khối lượng các chất được bảo toàn.',
    bondNote: 'Liên kết cũ màu xám bị phá vỡ, liên kết mới màu vàng hình thành giữa đúng các nguyên tử đó.',
    loading: 'Đang cân bằng phương trình…',
    empty: 'Chọn hoặc nhập một phản ứng để xem.',
    stages: {
      reactants: 'Các chất tham gia',
      break: 'Liên kết cũ bị phá vỡ',
      rearrange: 'Các nguyên tử sắp xếp lại',
      form: 'Liên kết mới hình thành',
      products: 'Các chất sản phẩm',
    },
    captions: {
      reactants: 'Các phân tử chất tham gia ở trạng thái ban đầu, mỗi phân tử giữ nguyên các liên kết của nó.',
      break: 'Liên kết giữa các nguyên tử trong phân tử chất tham gia bị phá vỡ.',
      rearrange: 'Các nguyên tử không mất đi và không sinh ra, chúng chỉ di chuyển và sắp xếp lại.',
      form: 'Liên kết mới hình thành giữa các nguyên tử, tạo ra phân tử chất sản phẩm.',
      products: 'Số nguyên tử của mỗi nguyên tố trước và sau phản ứng bằng nhau.',
    },
    errors: {
      invalidFormula: 'Công thức “{{formula}}” chưa đúng. Viết hoa chữ cái đầu mỗi nguyên tố, ví dụ H2O, CO2.',
      invalidEquation: 'Phương trình cần đúng một mũi tên giữa chất tham gia và sản phẩm, ví dụ H2 + O2 -> H2O.',
      unbalanceable: 'Không cân bằng được phương trình này. Hãy kiểm tra lại các chất ở hai vế.',
      unknownMolecule: 'Chưa có mô hình 3D cho {{formulas}}. Hiện mô phỏng được các chất trong danh mục phân tử.',
      fallback: 'Chưa kết nối được máy chủ. Hãy thử lại sau.',
    },
  },
}

const en: typeof vi = {
  reaction: {
    choose: 'Choose a reaction',
    custom: 'Or type an unbalanced equation',
    placeholder: 'For example: CH4 + O2 -> CO2 + H2O',
    inputLabel: 'Chemical equation',
    simulate: 'Simulate',
    balanced: 'Balanced equation',
    atomsTitle: 'Atoms on each side',
    element: 'Element',
    before: 'Before',
    after: 'After',
    conservationNote:
      'Atoms are neither destroyed nor created; they only bond in a new way. That is why the total mass of the substances is conserved.',
    bondNote: 'Old bonds in grey break, and new bonds in yellow form between the very same atoms.',
    loading: 'Balancing the equation…',
    empty: 'Choose or type a reaction to view it.',
    stages: {
      reactants: 'Reactants',
      break: 'Old bonds break',
      rearrange: 'Atoms rearrange',
      form: 'New bonds form',
      products: 'Products',
    },
    captions: {
      reactants: 'The reactant molecules start out whole, each keeping its own bonds.',
      break: 'The bonds between atoms in the reactant molecules break.',
      rearrange: 'No atoms are destroyed or created; they only move and regroup.',
      form: 'New bonds form between the atoms, making the product molecules.',
      products: 'Each element has the same number of atoms before and after the reaction.',
    },
    errors: {
      invalidFormula: 'The formula “{{formula}}” is not valid. Start each element with a capital letter, for example H2O, CO2.',
      invalidEquation: 'The equation needs exactly one arrow between reactants and products, for example H2 + O2 -> H2O.',
      unbalanceable: 'This equation cannot be balanced. Check the substances on both sides.',
      unknownMolecule: 'There is no 3D model for {{formulas}} yet. Only substances in the molecule catalogue can be simulated.',
      fallback: 'Cannot reach the server. Try again later.',
    },
  },
}

export const reactionsText = { vi, en }
