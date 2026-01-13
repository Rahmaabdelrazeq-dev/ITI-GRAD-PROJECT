import { useState } from "react";
import { Calendar as CalendarIcon, Search } from "lucide-react";
import { format } from "date-fns";
import { Button } from "../../../../features/common/components/Button";
import { ButtonVariant, ButtonSize } from "../../../../enums/button";
import { InputType } from "../../../../enums/input";
import { Input } from "../../../common/components/Inputfield";
import type { AuditLogsFilterProps } from "../../types/audit";

export const AuditLogsFilter = ({
  filters,
  onFilterChange,
}: AuditLogsFilterProps) => {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateRange, setDateRange] = useState({
    from: filters.dateRange.from ? new Date(filters.dateRange.from) : null,
    to: filters.dateRange.to ? new Date(filters.dateRange.to) : null,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    onFilterChange({
      ...filters,
      [name]: value,
    });
  };

  const handleDateChange = (dates: { from: Date | null; to: Date | null }) => {
    setDateRange(dates);
    onFilterChange({
      ...filters,
      dateRange: {
        from: dates.from ? dates.from.toISOString() : "",
        to: dates.to ? dates.to.toISOString() : "",
      },
    });
  };

  const clearFilters = () => {
    onFilterChange({
      action: "",
      model: "",
      dateRange: { from: "", to: "" },
    });
    setDateRange({ from: null, to: null });
  };

  return (
    <div className="flex flex-col sm:flex-row gap-2 w-full">
      <div className="relative flex-1">
        <Input
          type={InputType.TEXT}
          label="Search by action"
          placeholder="Search by action..."
          name="action"
          value={filters.action}
          onChange={handleInputChange}
          icon={<Search className="h-4 w-4" />}
          className="w-full"
        />
      </div>

      <div className="relative flex-1">
        <Input
          type={InputType.TEXT}
          label="Filter by model"
          placeholder="Filter by model..."
          name="model"
          value={filters.model}
          onChange={handleInputChange}
          className="w-full"
        />
      </div>

      <div className="relative">
        <Button
          variant={ButtonVariant.OUTLINE}
          className="w-60 justify-start text-left font-normal"
          onClick={() => setShowDatePicker(!showDatePicker)}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {dateRange.from ? (
            dateRange.to ? (
              `${format(dateRange.from, 'MMM d, yyyy')} - ${format(dateRange.to, 'MMM d, yyyy')}`
            ) : (
              format(dateRange.from, 'MMM d, yyyy')
            )
          ) : (
            <span>Pick a date range</span>
          )}
        </Button>

        {showDatePicker && (
          <div className="absolute z-50 mt-1 w-auto rounded-md border bg-white p-4 shadow-lg">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Input
                  type={InputType.DATE}
                  label="From"
                  value={dateRange.from ? format(dateRange.from, 'yyyy-MM-dd') : ''}
                  onChange={(e) =>
                    handleDateChange({
                      from: e.target.value ? new Date(e.target.value) : null,
                      to: dateRange.to,
                    })
                  }
                />
                <span className="text-muted-foreground">to</span>
                <Input
                  type={InputType.DATE}
                  label="To"
                  value={dateRange.to ? format(dateRange.to, 'yyyy-MM-dd') : ''}
                  min={
                    dateRange.from
                      ? format(dateRange.from, 'yyyy-MM-dd')
                      : undefined
                  }
                  onChange={(e) =>
                    handleDateChange({
                      from: dateRange.from,
                      to: e.target.value ? new Date(e.target.value) : null,
                    })
                  }
                />
              </div>
              <div className="flex justify-end pt-2">
                <Button
                  variant={ButtonVariant.GHOST}
                  size={ButtonSize.SM}
                  onClick={() => setShowDatePicker(false)}
                >
                  Done
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      <Button variant={ButtonVariant.OUTLINE} onClick={clearFilters}>
        Clear Filters
      </Button>
    </div>
  );
};
