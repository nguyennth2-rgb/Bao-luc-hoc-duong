import React, { useState } from 'react';
import { GradeLevel, Gender, AnonymousReport } from '../types';
import { MOCK_ANALYTICS, INITIAL_REPORTS } from '../data/mockLeaderboard';
import { GRADES_DATA } from '../data/grades';
import { sounds } from '../utils/audio';
import { 
  GraduationCap, 
  Users, 
  Activity, 
  AlertTriangle, 
  CheckCircle2, 
  MessageSquare, 
  Filter, 
  Sparkles, 
  Clock, 
  ShieldCheck, 
  BarChart3,
  TrendingUp,
  FileText,
  Search
} from 'lucide-react';

interface TeacherDashboardProps {
  reports: AnonymousReport[];
  onUpdateReportStatus: (id: string, status: 'pending' | 'reviewed' | 'resolved', notes?: string) => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  reports,
  onUpdateReportStatus
}) => {
  const [selectedGrade, setSelectedGrade] = useState<'all' | GradeLevel>('all');
  const [selectedGender, setSelectedGender] = useState<'all' | Gender>('all');
  const [activeTab, setActiveTab] = useState<'overview' | 'reports' | 'topics'>('overview');
  const [searchReport, setSearchReport] = useState('');

  const analytics = MOCK_ANALYTICS;

  // Filtered reports
  const filteredReports = reports.filter(r => {
    if (selectedGrade !== 'all' && r.grade !== selectedGrade) return false;
    if (selectedGender !== 'all' && r.gender !== selectedGender) return false;
    if (searchReport) {
      const q = searchReport.toLowerCase();
      return r.description.toLowerCase().includes(q) || r.type.toLowerCase().includes(q) || r.className.toLowerCase().includes(q);
    }
    return true;
  });

  const pendingReportCount = reports.filter(r => r.status === 'pending').length;

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border-b-4 border-orange-500">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-orange-500 text-white text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
                HỆ THỐNG QUẢN TRỊ FPT EDU
              </span>
              <span className="text-xs text-slate-400">Dành Cho Ban Giám Hiệu & Giáo Viên Chủ Nhiệm</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display">
              Bảng Giám Sát & Phòng Chống Bạo Lực Học Đường
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
              Theo dõi mức độ thấu hiểu, tỷ lệ hoàn thành theo khối lớp, giới tính và tiếp nhận các báo cáo ẩn danh từ học sinh toàn trường.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-800 border border-slate-700 px-4 py-2.5 rounded-2xl text-center">
              <div className="text-[11px] text-slate-400 font-semibold">Học sinh hoàn thành</div>
              <div className="text-xl font-extrabold text-orange-400 font-display">
                {analytics.totalStudentsCompleted}
              </div>
            </div>
            <div className="bg-slate-800 border border-slate-700 px-4 py-2.5 rounded-2xl text-center">
              <div className="text-[11px] text-slate-400 font-semibold">Thư chờ xử lý</div>
              <div className="text-xl font-extrabold text-red-400 font-display animate-pulse">
                {pendingReportCount}
              </div>
            </div>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mt-6 pt-6 border-t border-slate-800 text-xs">
          {/* Grade Filter */}
          <div>
            <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1">Lọc Theo Khối Lớp</label>
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value as any)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-orange-500 font-semibold"
            >
              <option value="all">Toàn bộ Khối THCS (Khối 6, 7, 8, 9)</option>
              <option value="grade-6">Khối 6 (Lớp 6)</option>
              <option value="grade-7">Khối 7 (Lớp 7)</option>
              <option value="grade-8">Khối 8 (Lớp 8)</option>
              <option value="grade-9">Khối 9 (Lớp 9)</option>
            </select>
          </div>

          {/* Gender Filter */}
          <div>
            <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1">Lọc Theo Giới Tính</label>
            <select
              value={selectedGender}
              onChange={(e) => setSelectedGender(e.target.value as any)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-orange-500 font-semibold"
            >
              <option value="all">Tất cả giới tính</option>
              <option value="male">Nam sinh</option>
              <option value="female">Nữ sinh</option>
              <option value="other">Tùy chọn khác</option>
            </select>
          </div>

          {/* Active View Selector */}
          <div className="flex items-end gap-1">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex-1 py-2 px-3 rounded-xl font-bold transition text-center ${
                activeTab === 'overview' ? 'bg-orange-500 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Tổng Quan
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`flex-1 py-2 px-3 rounded-xl font-bold transition text-center relative ${
                activeTab === 'reports' ? 'bg-orange-500 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Hộp Thư ({reports.length})
              {pendingReportCount > 0 && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: OVERVIEW & ANALYTICS */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          
          {/* Key Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-xs text-slate-500 font-bold mb-1">
                <span>Điểm Đánh Giá TB</span>
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-2xl font-black text-slate-900 font-display">
                {analytics.avgScore} <span className="text-xs font-normal text-slate-400">/ 100</span>
              </div>
              <div className="text-[11px] text-emerald-600 font-bold mt-1">
                +4.2% so với tháng trước
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-xs text-slate-500 font-bold mb-1">
                <span>Tỷ Lệ Tham Gia Khối 6</span>
                <span className="text-xs font-black text-orange-600">94%</span>
              </div>
              <div className="text-2xl font-black text-slate-900 font-display">220 / 234</div>
              <div className="text-[11px] text-slate-500 font-medium mt-1">Hòa nhập môi trường tốt</div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-xs text-slate-500 font-bold mb-1">
                <span>Tỷ Lệ Tham Gia Khối 9</span>
                <span className="text-xs font-black text-emerald-600">95%</span>
              </div>
              <div className="text-2xl font-black text-slate-900 font-display">202 / 212</div>
              <div className="text-[11px] text-slate-500 font-medium mt-1">Ý thức trách nhiệm cao</div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-xs text-slate-500 font-bold mb-1">
                <span>Điểm Cứu Trợ 111</span>
                <ShieldCheck className="w-4 h-4 text-blue-600" />
              </div>
              <div className="text-2xl font-black text-blue-600 font-display">95%</div>
              <div className="text-[11px] text-slate-500 font-medium mt-1">Nhớ hotline khẩn cấp</div>
            </div>

          </div>

          {/* Grade & Gender Comparison Matrix */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Grade Breakdown */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-orange-500" />
                  <span>Tiến Độ Theo Khối Lớp (6 – 9)</span>
                </h3>
                <span className="text-xs font-semibold text-slate-400">Niên khóa 2026</span>
              </div>

              <div className="space-y-4 pt-2">
                {(Object.keys(GRADES_DATA) as GradeLevel[]).map((gKey) => {
                  const g = GRADES_DATA[gKey];
                  const stats = analytics.gradeStats[gKey] || { total: 200, avgScore: 88, completionRate: 90 };

                  return (
                    <div key={gKey} className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs font-bold">
                        <span className="text-slate-800">{g.name}</span>
                        <span className="text-orange-600">{stats.completionRate}% Hoàn thành ({stats.total} HS)</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-orange-500 to-amber-500 h-full rounded-full"
                          style={{ width: `${stats.completionRate}%` }}
                        />
                      </div>
                      <div className="text-[11px] text-slate-400 font-medium flex justify-between">
                        <span>Điểm trung bình: {stats.avgScore} / 100</span>
                        <span>Trọng tâm: {g.keyTopics[0]}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Risk Topics Radar Matrix */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                  <span>Vùng Rủi Ro Cần Can Thiệp Sư Phạm</span>
                </h3>
                <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
                  Phân tích tâm lý
                </span>
              </div>

              <div className="space-y-3 pt-2">
                {analytics.riskTopics.map((topic, i) => (
                  <div key={i} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between gap-4">
                    <div>
                      <div className="font-bold text-xs text-slate-800">{topic.topic}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        Điểm hiểu biết: <strong className="text-slate-700">{topic.score}/100</strong>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs font-black px-2.5 py-1 rounded-xl ${
                        topic.studentStrugglingPct >= 30 
                          ? 'bg-red-100 text-red-800' 
                          : topic.studentStrugglingPct >= 20 
                          ? 'bg-amber-100 text-amber-800' 
                          : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {topic.studentStrugglingPct}% học sinh còn lúng túng
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Gender Insights */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
            <h3 className="font-extrabold text-base text-slate-900 mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-600" />
              <span>Phân Tích Đặc Thù Theo Giới Tính (Nam / Nữ)</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 space-y-2">
                <div className="flex items-center gap-2 font-black text-xs text-blue-800 uppercase">
                  <span>👦 Nam Sinh ({analytics.genderStats.male.total} HS)</span>
                </div>
                <div className="text-xs text-slate-700">
                  <span className="font-bold">Điểm TB:</span> {analytics.genderStats.male.avgScore} / 100
                </div>
                <div className="text-xs text-slate-600">
                  <span className="font-bold">Vấn đề quan tâm nhất:</span> {analytics.genderStats.male.topConcern}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-100 space-y-2">
                <div className="flex items-center gap-2 font-black text-xs text-rose-800 uppercase">
                  <span>👧 Nữ Sinh ({analytics.genderStats.female.total} HS)</span>
                </div>
                <div className="text-xs text-slate-700">
                  <span className="font-bold">Điểm TB:</span> {analytics.genderStats.female.avgScore} / 100
                </div>
                <div className="text-xs text-slate-600">
                  <span className="font-bold">Vấn đề quan tâm nhất:</span> {analytics.genderStats.female.topConcern}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100 space-y-2">
                <div className="flex items-center gap-2 font-black text-xs text-emerald-800 uppercase">
                  <span>✨ Bản Sắc & Tùy Chọn ({analytics.genderStats.other.total} HS)</span>
                </div>
                <div className="text-xs text-slate-700">
                  <span className="font-bold">Điểm TB:</span> {analytics.genderStats.other.avgScore} / 100
                </div>
                <div className="text-xs text-slate-600">
                  <span className="font-bold">Vấn đề quan tâm nhất:</span> {analytics.genderStats.other.topConcern}
                </div>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: ANONYMOUS INCIDENT REPORTS */}
      {activeTab === 'reports' && (
        <div className="space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 font-display">
                Hộp Thư Phản Ánh Ẩn Danh Của Học Sinh
              </h2>
              <p className="text-xs text-slate-500">
                Các thông tin được học sinh gửi ẩn danh về bạo lực mạng, bắt nạt thể chất hoặc mâu thuẫn cần hỗ trợ.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchReport}
                onChange={(e) => setSearchReport(e.target.value)}
                placeholder="Tìm theo lớp, nội dung..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Reports List */}
          <div className="space-y-4">
            {filteredReports.map((rep) => {
              const isPending = rep.status === 'pending';
              const isReviewed = rep.status === 'reviewed';

              return (
                <div
                  key={rep.id}
                  className={`p-6 rounded-3xl border transition-all bg-white space-y-4 shadow-xs ${
                    isPending ? 'border-orange-300 ring-2 ring-orange-100' : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-slate-900 bg-slate-100 px-3 py-1 rounded-xl">
                        Lớp {rep.className}
                      </span>
                      <span className="text-slate-500 font-semibold">{rep.timestamp}</span>
                      <span className={`px-2.5 py-0.5 rounded-full font-black uppercase text-[10px] ${
                        rep.urgency === 'critical' ? 'bg-red-100 text-red-800' :
                        rep.urgency === 'high' ? 'bg-orange-100 text-orange-800' :
                        rep.urgency === 'medium' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'
                      }`}>
                        Mức độ: {rep.urgency}
                      </span>
                    </div>

                    {/* Status Badge */}
                    <div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        rep.status === 'resolved' ? 'bg-emerald-100 text-emerald-800' :
                        rep.status === 'reviewed' ? 'bg-sky-100 text-sky-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {rep.status === 'resolved' ? 'Đã giải quyết' :
                         rep.status === 'reviewed' ? 'Đang can thiệp' : 'Chờ xử lý'}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs font-black text-orange-600 uppercase tracking-wider">
                      Dạng sự việc: {rep.type}
                    </div>
                    <p className="text-sm text-slate-800 leading-relaxed font-medium bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      "{rep.description}"
                    </p>
                  </div>

                  {rep.teacherNotes && (
                    <div className="text-xs text-slate-600 bg-emerald-50/70 border border-emerald-200 p-3 rounded-xl">
                      <span className="font-bold text-emerald-800">Ghi chú xử lý của GVCN / Phòng Tâm lý: </span>
                      {rep.teacherNotes}
                    </div>
                  )}

                  {/* Actions to update status */}
                  <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-slate-100 text-xs">
                    {rep.status !== 'reviewed' && (
                      <button
                        onClick={() => {
                          sounds.playClick();
                          onUpdateReportStatus(rep.id, 'reviewed', 'GVCN đã tiếp nhận và đang tiến hành gặp gỡ học sinh.');
                        }}
                        className="px-3 py-1.5 rounded-xl border border-sky-300 bg-sky-50 text-sky-700 font-bold hover:bg-sky-100 transition"
                      >
                        Đánh dấu: Đang can thiệp
                      </button>
                    )}

                    {rep.status !== 'resolved' && (
                      <button
                        onClick={() => {
                          sounds.playCorrect();
                          onUpdateReportStatus(rep.id, 'resolved', 'Đã phối hợp phụ huynh và phòng tâm lý giải quyết dứt điểm.');
                        }}
                        className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition"
                      >
                        Xác nhận: Đã giải quyết an toàn
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

    </div>
  );
};
