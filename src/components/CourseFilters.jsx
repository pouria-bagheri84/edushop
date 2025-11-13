export default function CourseFilters({ filters, setFilters, categories }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm space-y-4">
      <h3 className="font-bold text-lg">فیلترها</h3>

      <div>
        <label className="block text-sm font-medium mb-2">جستجو</label>
        <input
          type="text"
          placeholder="نام دوره یا مدرس..."
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">دسته‌بندی</label>
        <select
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary"
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
        >
          <option value="">همه</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">سطح</label>
        <select
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary"
          value={filters.level}
          onChange={(e) => setFilters({ ...filters, level: e.target.value })}
        >
          <option value="">همه سطوح</option>
          <option>مبتدی</option>
          <option>مبتدی تا متوسط</option>
          <option>متوسط تا پیشرفته</option>
          <option>پیشرفته</option>
        </select>
      </div>
    </div>
  )
}