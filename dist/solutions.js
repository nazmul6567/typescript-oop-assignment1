const multiplyValue = (value, multiplier) => {
    if (multiplier === undefined) {
        return value * 2;
    }
    return value * multiplier;
};
const processInput = (value) => {
    if (typeof value === 'string') {
        return value.trim().toLowerCase();
    }
    else if (typeof value === 'number') {
        return value * 10;
    }
    else {
        if (value === true) {
            return 'Active';
        }
        else {
            return 'Inactive';
        }
    }
};
const formatCoordinate = (coordinate) => {
    return ('Location: ' +
        coordinate[2] +
        ' (' +
        coordinate[0] +
        ', ' +
        coordinate[1] +
        ')');
};
const concatenateArrays = (...arrays) => {
    const result = [];
    for (let i = 0; i < arrays.length; i++) {
        for (let j = 0; j < arrays[i].length; j++) {
            result.push(arrays[i][j]);
        }
    }
    return result;
};
const getPopularCourses = (courses, minStudents) => {
    return courses.filter((course) => {
        return course.isPublished === true && course.students >= minStudents;
    });
};
const pluckValues = (items, key) => {
    const values = [];
    for (let i = 0; i < items.length; i++) {
        values.push(items[i][key]);
    }
    return values;
};
class Employee {
    name;
    baseSalary;
    constructor(name, baseSalary) {
        this.name = name;
        this.baseSalary = baseSalary;
    }
    getDetails() {
        return 'Employee: ' + this.name + ', Base Salary: ' + this.baseSalary;
    }
}
class Manager extends Employee {
    department;
    constructor(name, baseSalary, department) {
        super(name, baseSalary);
        this.department = department;
    }
    getRoleInfo() {
        return 'Manager of ' + this.department + ': ' + this.name;
    }
}
const validateAgeAsync = async (age) => {
    return new Promise((resolve, reject) => {
        if (age >= 18) {
            setTimeout(() => {
                resolve('Access Granted');
            }, 1000);
        }
        else {
            reject(new Error('Access Denied: Must be 18 or older'));
        }
    });
};
export {};
