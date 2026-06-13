import { useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, X } from "lucide-react-native";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

type DatePickerFieldProps = {
  allowClear?: boolean;
  label: string;
  maximumDate?: Date;
  minimumDate?: Date;
  onChange: (date: Date | null) => void;
  placeholder?: string;
  value: Date | null;
};

const DAYS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
const MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];
const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

function normalizeDate(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameDate(firstDate: Date, secondDate: Date) {
  return normalizeDate(firstDate).getTime() === normalizeDate(secondDate).getTime();
}

function isDateDisabled(date: Date, minimumDate?: Date, maximumDate?: Date) {
  const normalizedDate = normalizeDate(date).getTime();

  if (minimumDate && normalizedDate < normalizeDate(minimumDate).getTime()) {
    return true;
  }

  if (maximumDate && normalizedDate > normalizeDate(maximumDate).getTime()) {
    return true;
  }

  return false;
}

function getMonthWeeks(monthDate: Date) {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: Array<Date | null> = Array.from(
    { length: firstDay.getDay() },
    () => null,
  );

  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(new Date(year, month, day));
  }

  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  const weeks: Array<Array<Date | null>> = [];

  for (let index = 0; index < cells.length; index += 7) {
    weeks.push(cells.slice(index, index + 7));
  }

  return weeks;
}

export function formatDateLabel(date: Date) {
  const normalizedDate = normalizeDate(date);
  return `${normalizedDate.getDate()} ${
    SHORT_MONTHS[normalizedDate.getMonth()]
  } ${normalizedDate.getFullYear()}`;
}

export function DatePickerField({
  allowClear = false,
  label,
  maximumDate,
  minimumDate,
  onChange,
  placeholder = "Pilih tanggal",
  value,
}: DatePickerFieldProps) {
  const [isVisible, setIsVisible] = useState(false);
  const today = useMemo(() => normalizeDate(new Date()), []);
  const [visibleMonth, setVisibleMonth] = useState(
    normalizeDate(value ?? minimumDate ?? new Date()),
  );
  const monthWeeks = useMemo(() => getMonthWeeks(visibleMonth), [visibleMonth]);
  const displayValue = value ? formatDateLabel(value) : placeholder;

  const handleOpen = () => {
    setVisibleMonth(normalizeDate(value ?? minimumDate ?? today));
    setIsVisible(true);
  };

  const handleChangeMonth = (direction: -1 | 1) => {
    setVisibleMonth(
      (currentMonth) =>
        new Date(
          currentMonth.getFullYear(),
          currentMonth.getMonth() + direction,
          1,
        ),
    );
  };

  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={handleOpen}
        style={styles.inputBox}
      >
        <CalendarDays color="#6B7280" size={21} strokeWidth={2.3} />
        <Text
          numberOfLines={1}
          style={[styles.valueText, !value && styles.placeholderText]}
        >
          {displayValue}
        </Text>
      </Pressable>

      <Modal
        animationType="slide"
        onRequestClose={() => {
          setIsVisible(false);
        }}
        transparent
        visible={isVisible}
      >
        <View style={styles.backdrop}>
          <View style={styles.sheet}>
            <View style={styles.header}>
              <View>
                <Text style={styles.title}>{label}</Text>
                <Text style={styles.description}>Pilih tanggal dari kalender.</Text>
              </View>

              <Pressable
                accessibilityLabel="Tutup kalender"
                accessibilityRole="button"
                onPress={() => {
                  setIsVisible(false);
                }}
                style={styles.closeButton}
              >
                <X color="#1A3C6E" size={22} strokeWidth={2.5} />
              </Pressable>
            </View>

            <View style={styles.monthHeader}>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  handleChangeMonth(-1);
                }}
                style={styles.monthButton}
              >
                <ChevronLeft color="#1A3C6E" size={22} strokeWidth={2.5} />
              </Pressable>

              <Text style={styles.monthTitle}>
                {MONTHS[visibleMonth.getMonth()]} {visibleMonth.getFullYear()}
              </Text>

              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  handleChangeMonth(1);
                }}
                style={styles.monthButton}
              >
                <ChevronRight color="#1A3C6E" size={22} strokeWidth={2.5} />
              </Pressable>
            </View>

            <View style={styles.dayHeader}>
              {DAYS.map((day) => (
                <Text key={day} style={styles.dayHeaderText}>
                  {day}
                </Text>
              ))}
            </View>

            <View style={styles.calendarGrid}>
              {monthWeeks.map((week, weekIndex) => (
                <View key={`week-${weekIndex}`} style={styles.weekRow}>
                  {week.map((date, dayIndex) => {
                    if (!date) {
                      return (
                        <View
                          key={`empty-${weekIndex}-${dayIndex}`}
                          style={styles.dateCell}
                        />
                      );
                    }

                    const selected = value ? isSameDate(date, value) : false;
                    const disabled = isDateDisabled(
                      date,
                      minimumDate,
                      maximumDate,
                    );
                    const isToday = isSameDate(date, today);

                    return (
                      <Pressable
                        accessibilityRole="button"
                        disabled={disabled}
                        key={date.getTime()}
                        onPress={() => {
                          onChange(normalizeDate(date));
                          setIsVisible(false);
                        }}
                        style={[
                          styles.dateCell,
                          isToday && !selected && styles.todayDateCell,
                          selected && styles.selectedDateCell,
                        ]}
                      >
                        <Text
                          style={[
                            styles.dateText,
                            isToday && !selected && styles.todayDateText,
                            selected && styles.selectedDateText,
                            disabled && styles.disabledDateText,
                          ]}
                        >
                          {date.getDate()}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              ))}
            </View>

            <View style={styles.actions}>
              {allowClear ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    onChange(null);
                    setIsVisible(false);
                  }}
                  style={styles.secondaryButton}
                >
                  <Text style={styles.secondaryButtonText}>Kosongkan</Text>
                </Pressable>
              ) : null}

              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  setIsVisible(false);
                }}
                style={styles.primaryButton}
              >
                <Text style={styles.primaryButtonText}>Selesai</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 18,
  },
  backdrop: {
    backgroundColor: "rgba(26, 26, 46, 0.28)",
    flex: 1,
    justifyContent: "flex-end",
  },
  calendarGrid: {
    marginTop: 8,
  },
  closeButton: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 999,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  dateCell: {
    alignItems: "center",
    borderRadius: 999,
    flex: 1,
    height: 42,
    justifyContent: "center",
    marginVertical: 3,
  },
  dateText: {
    color: "#1A1A2E",
    fontSize: 14,
    fontWeight: "800",
  },
  dayHeader: {
    flexDirection: "row",
    marginTop: 16,
  },
  dayHeaderText: {
    color: "#8A94A6",
    flex: 1,
    fontSize: 12,
    fontWeight: "800",
    textAlign: "center",
  },
  description: {
    color: "#5C667A",
    fontSize: 14,
    fontWeight: "500",
    marginTop: 3,
  },
  disabledDateText: {
    color: "#C4C6D0",
  },
  fieldGroup: {
    marginTop: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  inputBox: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: "row",
    minHeight: 54,
    paddingHorizontal: 14,
  },
  label: {
    color: "#667899",
    fontSize: 13,
    fontWeight: "800",
    marginBottom: 8,
    textTransform: "uppercase",
  },
  monthButton: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    height: 42,
    justifyContent: "center",
    width: 42,
  },
  monthHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
  },
  monthTitle: {
    color: "#1A1A2E",
    fontSize: 17,
    fontWeight: "800",
  },
  placeholderText: {
    color: "#8A94A6",
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: "#1A3C6E",
    borderRadius: 12,
    flex: 1,
    height: 52,
    justifyContent: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  secondaryButton: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderRadius: 12,
    borderWidth: 1,
    flex: 1,
    height: 52,
    justifyContent: "center",
  },
  secondaryButtonText: {
    color: "#1A1A2E",
    fontSize: 15,
    fontWeight: "800",
  },
  selectedDateCell: {
    backgroundColor: "#1A3C6E",
  },
  selectedDateText: {
    color: "#FFFFFF",
  },
  sheet: {
    backgroundColor: "#F4F6FA",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 28,
  },
  title: {
    color: "#1A3C6E",
    fontSize: 22,
    fontWeight: "800",
  },
  valueText: {
    color: "#1A1A2E",
    flex: 1,
    fontSize: 15,
    fontWeight: "700",
    marginLeft: 12,
  },
  todayDateCell: {
    borderColor: "#F5A623",
    borderWidth: 1,
  },
  todayDateText: {
    color: "#1A3C6E",
  },
  weekRow: {
    flexDirection: "row",
  },
});
